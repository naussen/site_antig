"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, EyeOff, Link2, Loader2, X, XCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { withSiteBasePath } from "@/lib/site-paths.mjs";
import { createClient } from "@/lib/supabase/client";
import { getAnswerStatusLabel, getQuestionPresentation } from "@/lib/questions/presentation.mjs";
import type { QuestionAnswerResult, QuestionListItem, QuestionRevealResult } from "@/types/database";

interface QuestionCardProps {
  question: QuestionListItem;
  position: number;
  onAnswered: (answer: QuestionAnswerResult) => void;
  onReviewChange?: (marked: boolean) => void;
  onHidden: () => Promise<void>;
  onBusyChange: (busy: boolean) => void;
}

function QuestionMarkdown({ children, compact = false }: { children: string; compact?: boolean }) {
  return (
    <div className={`markdown-content w-full min-w-0 ${compact ? "question-option-markdown text-base! [&_p]:leading-relaxed! [&_li]:leading-relaxed!" : "question-statement-markdown"} [&>:where(h1,h2,h3,h4,h5,p,ul,ol,blockquote,pre)]:mx-0! [&>:where(h1,h2,h3,h4,h5,p,ul,ol,blockquote,pre)]:w-full! [&_a]:break-words [&_a]:[overflow-wrap:anywhere] [&_p]:break-words [&_.katex-display]:max-w-full [&_.katex-display]:overflow-x-auto`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: "ignore", trust: false }]]}
        components={{
          img: ({ src, alt }) => typeof src === "string" && /^\/resumos\/questions\/calculations\/pdf_[a-z0-9_]+\.png$/iu.test(src)
            ? <img src={src} alt={alt ?? "Memória de cálculo"} loading="lazy" className="my-3 max-w-full rounded-lg" />
            : <span>{alt ?? "Imagem indisponível"}</span>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

function QuestionStatement({ sections }: { sections: ReturnType<typeof getQuestionPresentation>["sections"] }) {
  return (
    <div className="w-full min-w-0 space-y-4">
      {sections.map((section, index) => {
        if (section.kind === "title") {
          return <h3 key={index} className="text-sm font-semibold tracking-wide text-[var(--accent)]">{section.content}</h3>;
        }
        if (section.kind === "source") {
          return <div key={index} aria-label="Fonte do texto" className="border-l-2 border-[var(--border-strong)] pl-3 text-sm text-[var(--text-muted)]"><QuestionMarkdown>{section.content}</QuestionMarkdown></div>;
        }
        return (
          <QuestionMarkdown key={index}>{section.content}</QuestionMarkdown>
        );
      })}
    </div>
  );
}

export function QuestionCard({ question, position, onAnswered, onReviewChange, onHidden, onBusyChange }: QuestionCardProps) {
  const presentation = getQuestionPresentation(question.statement_markdown, question.question_type);
  const answerStatusLabel = getAnswerStatusLabel(question.answer_status);
  const primaryDiscipline = question.disciplines.find((item) => item.is_primary) ?? question.disciplines[0];
  const primaryTopic = question.topics.find((topic) => topic.relation_type === "primary") ?? question.topics[0];
  const primarySubtopic = question.subtopics?.find((subtopic) => subtopic.is_primary) ?? question.subtopics?.[0];
  const relatedTopics = question.topics.filter((topic) => topic.topic_id !== primaryTopic?.topic_id);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const pendingSubmission = useRef<{ questionId: string; optionId: string; id: string } | null>(null);
  const [answer, setAnswer] = useState<QuestionAnswerResult | null>(null);
  const [revealedAnswer, setRevealedAnswer] = useState<QuestionRevealResult | null>(null);
  const [markedForReview, setMarkedForReview] = useState(question.preference?.marked_for_review ?? false);
  const preferenceInFlight = useRef(false);
  const [savingReview, setSavingReview] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<string | null>(null);
  const [linkStatus, setLinkStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const explanationMarkdown = answer?.explanation_markdown ?? revealedAnswer?.explanation_markdown;
  const revealedOption = revealedAnswer ? question.options.find((option) => option.id === revealedAnswer.correct_option_id) : null;

  const submitAnswer = async () => {
    if (!selectedOptionId || answer || revealedAnswer || loading) return;
    setLoading(true);
    onBusyChange(true);
    setError(null);
    try {
      // A confirmação pode se perder depois que o banco já registrou a tentativa.
      let submission = pendingSubmission.current;
      if (submission?.questionId !== question.id || submission.optionId !== selectedOptionId) {
        submission = { questionId: question.id, optionId: selectedOptionId, id: crypto.randomUUID() };
        pendingSubmission.current = submission;
      }
      const { data, error: requestError } = await createClient().rpc("submit_question_answer", {
        p_submission_id: submission.id,
        p_question_id: question.id,
        p_selected_option_id: selectedOptionId,
        p_duration_ms: null,
      });
      if (requestError) throw requestError;
      pendingSubmission.current = null;
      const confirmedAnswer = data as QuestionAnswerResult;
      setAnswer(confirmedAnswer);
      onAnswered(confirmedAnswer);
    } catch {
      setError("Não foi possível registrar sua resposta. Tente novamente.");
    } finally {
      setLoading(false);
      onBusyChange(false);
    }
  };

  const revealAnswer = async () => {
    if (answer || revealedAnswer || loading) return;
    setLoading(true);
    onBusyChange(true);
    setError(null);
    try {
      const { data, error: requestError } = await createClient().rpc("get_question_answer", { p_question_id: question.id });
      if (requestError) throw requestError;
      setSelectedOptionId(null);
      setRevealedAnswer(data as QuestionRevealResult);
    } catch {
      setError("Não foi possível mostrar o gabarito. Tente novamente.");
    } finally {
      setLoading(false);
      onBusyChange(false);
    }
  };

  const updatePreference = async (action: "hide" | "review") => {
    if (loading || preferenceInFlight.current) return;
    preferenceInFlight.current = true;
    setLoading(true);
    setSavingReview(action === "review");
    onBusyChange(true);
    setError(null);
    setReviewStatus(null);
    try {
      const { data, error: requestError } = await createClient().rpc("set_question_preference", {
        p_question_id: question.id,
        p_hidden: action === "hide" ? true : null,
        p_marked_for_review: action === "review" ? !markedForReview : null,
        p_hidden_reason: action === "hide" ? "not_relevant" : null,
      });
      if (requestError) throw requestError;
      if (action === "hide") await onHidden();
      else {
        if (!data || typeof data.marked_for_review !== "boolean") throw new Error("Confirmação de revisão inválida");
        const confirmedMarked = data.marked_for_review;
        setMarkedForReview(confirmedMarked);
        setReviewStatus(confirmedMarked ? "Questão marcada para revisão." : "Questão removida da revisão.");
        onReviewChange?.(confirmedMarked);
      }
    } catch {
      setError("Não foi possível atualizar esta questão. Tente novamente.");
    } finally {
      preferenceInFlight.current = false;
      setSavingReview(false);
      setLoading(false);
      onBusyChange(false);
    }
  };

  const copyQuestionLink = async () => {
    const url = new URL(withSiteBasePath("/dashboard/questoes"), window.location.origin);
    url.searchParams.set("id", question.external_id || question.id);
    try {
      await navigator.clipboard.writeText(url.href);
      setLinkStatus("Link copiado");
    } catch {
      setLinkStatus("Não foi possível copiar o link");
    }
  };

  return (
    <article aria-label={`Questão ${position}`} className="question-card overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-lg)] sm:rounded-3xl">
      <div className="border-b border-[var(--border)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--bg-primary)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">Questão {position}</span>
            {question.disciplines.map((item) => <span key={item.slug} className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">{item.name}</span>)}
            {(question.exam_board || question.exam_year) && <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">{[question.exam_board, question.exam_year].filter(Boolean).join(" · ")}</span>}
            {presentation.sourceNumber && <span className="text-xs text-[var(--text-muted)]">Nº na prova: {presentation.sourceNumber}</span>}
            {answerStatusLabel && <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">{answerStatusLabel}</span>}
            {presentation.sourceNotice && <span className="text-xs font-semibold text-[var(--text-secondary)]">Aviso na fonte: {presentation.sourceNotice}</span>}
            </div>
            {(question.institution || question.position_name) && <p className="break-words text-xs text-[var(--text-secondary)]">{[question.institution, question.position_name].filter(Boolean).join(" · ")}</p>}
            {(primaryDiscipline || primaryTopic) && (
              <nav aria-label="Caminho taxonômico da questão" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] leading-relaxed">
                {primaryDiscipline && (
                  <span className="font-bold text-[var(--accent)]">{primaryDiscipline.name}</span>
                )}
                {primaryTopic && (
                  <>
                    <span className="text-[var(--text-muted)] select-none" aria-hidden="true">›</span>
                    {primaryTopic.is_navigable ? (
                      <Link href={`/${primaryTopic.topic_id}`} className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] hover:underline">
                        {primaryTopic.title}
                      </Link>
                    ) : (
                      <span className="font-semibold text-[var(--text-primary)]">{primaryTopic.title}</span>
                    )}
                  </>
                )}
                {primarySubtopic && (
                  <>
                    <span className="text-[var(--text-muted)] select-none" aria-hidden="true">›</span>
                    <span className="font-medium text-[var(--text-secondary)]">{primarySubtopic.title}</span>
                  </>
                )}
              </nav>
            )}
            {relatedTopics.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-semibold">Assuntos relacionados:</span>
                {relatedTopics.map((topic) => topic.is_navigable ? (
                  <Link key={topic.topic_id} href={`/${topic.topic_id}`} className="font-semibold text-[var(--accent)] hover:underline">{topic.title}</Link>
                ) : (
                  <span key={topic.topic_id}>{topic.title}</span>
                ))}
              </div>
            )}
            {question.subject && !question.topics.some((topic) => topic.title.trim().toLocaleLowerCase("pt-BR") === question.subject.trim().toLocaleLowerCase("pt-BR")) && <p className="break-words text-xs text-[var(--text-secondary)]"><span className="font-semibold">Assunto: </span>{question.subject}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button type="button" onClick={() => void copyQuestionLink()} aria-label="Copiar link da questão" title="Copiar link da questão" className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:h-10 sm:w-10"><Link2 size={18} aria-hidden="true" /></button>
            <button type="button" disabled={loading} onClick={() => void updatePreference("review")} aria-pressed={markedForReview} aria-busy={savingReview} title={markedForReview ? "Remover da revisão" : "Marcar para revisão"} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${markedForReview ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]" : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"}`}>
              {savingReview ? <Loader2 size={18} className="shrink-0 animate-spin" aria-hidden="true" /> : <Bookmark size={18} className="shrink-0" fill={markedForReview ? "currentColor" : "none"} aria-hidden="true" />}
              <span className="flex flex-col items-start gap-0.5"><span>REVISAR!</span><span className="text-[10px] font-medium">{savingReview ? "Salvando…" : markedForReview ? "Marcada" : "Não marcada"}</span></span>
            </button>
            <button type="button" disabled={loading} onClick={() => void updatePreference("hide")} className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-3 text-xs font-bold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:h-10"><EyeOff size={17} /> Não mostrar mais</button>
          </div>
        </div>
        <p role="status" className={linkStatus ? "mt-2 text-xs font-semibold text-[var(--text-secondary)]" : "sr-only"}>{linkStatus}</p>
        <p role="status" className={reviewStatus ? "mt-2 text-xs font-semibold text-[var(--accent)]" : "sr-only"}>{reviewStatus}</p>
        <div className="mt-5 text-base text-[var(--text-primary)] sm:text-[1.05rem]"><QuestionStatement sections={presentation.sections} /></div>
      </div>

      <fieldset className={`${question.question_type === "true_false" ? "grid gap-2 sm:grid-cols-2" : "space-y-2.5"} p-3 sm:p-5`} disabled={Boolean(answer || revealedAnswer) || loading}>
        <legend className="sr-only">Alternativas da questão {position}</legend>
        {question.options.map((option) => {
          const selected = selectedOptionId === option.id;
          const correct = answer?.correct_option_id === option.id;
          const wrongSelection = Boolean(answer) && selected && !correct;
          return <label key={option.id} className={`question-option flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 transition sm:px-4 ${correct ? "border-emerald-500 bg-emerald-500/10" : wrongSelection ? "border-red-500 bg-red-500/10" : selected ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] hover:border-[var(--border-strong)]"}`}>
            <input type="radio" name={`answer-${question.id}`} value={option.id} checked={selected} onChange={() => setSelectedOptionId(option.id)} className="mt-1 accent-[var(--accent)]" />
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--bg-primary)] text-[11px] font-black text-[var(--text-primary)]">{option.label}</span>
            <div className="min-w-0 flex-1 text-base text-[var(--text-primary)]"><QuestionMarkdown compact>{option.body_markdown}</QuestionMarkdown></div>
            {correct && <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />}
            {wrongSelection && <XCircle size={18} className="mt-0.5 shrink-0 text-red-500" />}
          </label>;
        })}
      </fieldset>

      {(answer || revealedAnswer) && <section className="mx-3 mb-3 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 sm:mx-5 sm:mb-5" aria-labelledby={`question-explanation-${question.id}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {answer && (answer.is_correct ? <CheckCircle2 className="text-emerald-500" size={21} /> : <XCircle className="text-red-500" size={21} />)}
            <h2 id={`question-explanation-${question.id}`} className="font-bold text-[var(--text-primary)]">{revealedAnswer ? "Resposta" : answer?.is_correct ? "Resposta correta" : "Resposta incorreta"}</h2>
          </div>
          {revealedAnswer && <button type="button" onClick={() => setRevealedAnswer(null)} aria-label="Fechar resposta" className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"><X size={16} /> Fechar</button>}
        </div>
        {revealedOption && <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">Alternativa correta: {revealedOption.label}</p>}
        <p className="mt-4 text-xs font-semibold text-[var(--accent)]">Comentário didático</p>
        <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{explanationMarkdown ? <QuestionMarkdown>{explanationMarkdown}</QuestionMarkdown> : <p>O comentário editorial desta questão ainda não foi publicado.</p>}</div>
      </section>}

      <footer className="flex flex-col gap-3 border-t border-[var(--border)] bg-[var(--bg-primary)] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <span className="text-xs text-[var(--text-muted)]">Seu resultado é atualizado após cada resposta.</span>
        <div className="flex flex-wrap gap-2">
          {!answer && !revealedAnswer && <button type="button" disabled={loading} onClick={() => void revealAnswer()} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-[var(--border)] px-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50 sm:flex-none">Ver resposta</button>}
          {!answer && !revealedAnswer && <button type="button" disabled={!selectedOptionId || loading} onClick={() => void submitAnswer()} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-contrast)] transition hover:-translate-y-0.5 disabled:opacity-50 sm:flex-none">{loading && <Loader2 size={17} className="animate-spin" />} Responder</button>}
        </div>
        {error && <p role="alert" className="w-full text-sm text-red-600">{error}</p>}
      </footer>
    </article>
  );
}
