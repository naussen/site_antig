"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { QuestionAnswerResult, QuestionListItem, QuestionListResult } from "@/types/database";
import { QuestionCard } from "../question-card";
import { buildWeeklyDiagnosis, emptyWeeklyExamProgress, getWeeklyExamWeek, parseWeeklyExamProgress,
  WEEKLY_EXAM_EVENT, weeklyExamStorageKey, weeklyExamSummary, weeklyPracticeUrl } from "./progress.mjs";
import type { WeeklyExam, WeeklyExamProgress, WeeklyObservation } from "./progress.mjs";

const buttonClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50";

function observationFor(question: QuestionListItem, correct: boolean | null, marked: boolean): WeeklyObservation {
  const topic = question.topics.find((item) => item.relation_type === "primary") ?? question.topics[0];
  const discipline = question.disciplines.find((item) => item.is_primary) ?? question.disciplines[0];
  const subtopic = question.subtopics?.find((item) => item.is_primary) ?? question.subtopics?.[0];
  return { correct, marked, subject: subtopic?.title || question.subject || topic?.title || "Assunto não informado",
    topicId: topic?.is_navigable ? topic.topic_id : null, disciplineSlug: discipline?.slug ?? null };
}

export function WeeklyExamClient({ userId, exams }: { userId: string; exams: WeeklyExam[] }) {
  const [weekStart] = useState(() => getWeeklyExamWeek());
  const [progress, setProgress] = useState<WeeklyExamProgress | null>(null);
  const progressRef = useRef<WeeklyExamProgress | null>(null);
  const [question, setQuestion] = useState<QuestionListItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [cardBusy, setCardBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const busy = cardBusy || saving;
  const [error, setError] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const exam = exams.find((item) => item.id === progress?.examId);
  const identifier = progress && exam ? exam.identifiers[progress.cursor] : null;

  const remember = useCallback((next: WeeklyExamProgress) => {
    progressRef.current = next;
    setProgress(next);
    try {
      window.localStorage.setItem(weeklyExamStorageKey(userId, next.weekStart, next.examId), JSON.stringify(next));
      window.localStorage.setItem(weeklyExamStorageKey(userId, next.weekStart), JSON.stringify({ version: 1, examId: next.examId }));
      setStorageError(null);
      window.dispatchEvent(new Event(WEEKLY_EXAM_EVENT));
    } catch {
      setStorageError("Este navegador não permitiu salvar o progresso. Você pode continuar nesta página; ao fechá-la, a retomada local pode não estar disponível. As respostas confirmadas continuam na sua conta.");
    }
  }, [userId]);

  useEffect(() => {
    let active = true;
    async function restore() {
      await Promise.resolve();
      if (!active || !exams.length) return;
      let saved: WeeklyExamProgress | null = null;
      try {
        const pointer = JSON.parse(window.localStorage.getItem(weeklyExamStorageKey(userId, weekStart)) ?? "null");
        const selected = exams.find((item) => item.id === pointer?.examId) ?? exams[0];
        const parsed = parseWeeklyExamProgress(window.localStorage.getItem(weeklyExamStorageKey(userId, weekStart, selected.id)), weekStart, exams);
        saved = parsed?.examId === selected.id ? parsed : emptyWeeklyExamProgress(weekStart, selected.id);
      } catch {
        setStorageError("Não foi possível recuperar a retomada local. Você pode escolher uma prova e continuar; suas respostas já confirmadas permanecem na conta.");
      }
      const next = saved ?? emptyWeeklyExamProgress(weekStart, exams[0].id);
      progressRef.current = next;
      setProgress(next);
    }
    void restore();
    return () => { active = false; };
  }, [userId, weekStart, exams]);

  useEffect(() => {
    let active = true;
    async function loadQuestion() {
      await Promise.resolve();
      if (!identifier) return;
      setLoading(true);
      setQuestion(null);
      setUnavailable(false);
      setError(null);
      try {
        const supabase = createClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || user?.id !== userId) throw new Error("session changed");
        const response = await supabase.rpc("list_questions_filtered_v2", {
          p_question_identifier: identifier, p_limit: 1, p_after_id: null, p_search: null,
          p_discipline_slug: null, p_topic_id: null, p_subtopic_id: null,
          p_exam_board: null, p_exam_year: null, p_include_hidden: false,
        });
        if (response.error) throw response.error;
        if (!active) return;
        const loaded = (response.data as QuestionListResult | null)?.items[0] ?? null;
        if (loaded && loaded.external_id !== identifier) throw new Error("unexpected identifier");
        setQuestion(loaded);
        setUnavailable(!loaded);
        const current = progressRef.current;
        if (loaded && current && (current.answers[identifier] || loaded.preference?.marked_for_review || current.unavailable.includes(identifier))) {
          const marked = loaded.preference?.marked_for_review ?? false;
          remember({ ...current, answers: { ...current.answers, [identifier]: observationFor(loaded, current.answers[identifier]?.correct ?? null, marked) }, marks: { ...current.marks, [identifier]: marked }, unavailable: current.unavailable.filter((id) => id !== identifier) });
        }
      } catch {
        if (active) setError("Não foi possível carregar a questão. Confira sua conexão e tente novamente. Se você trocou de conta, recarregue a página.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadQuestion();
    return () => { active = false; };
  }, [identifier, userId, retry, remember]);

  function chooseExam(examId: string) {
    const selected = exams.find((item) => item.id === examId);
    if (!selected || busy || loading) return;
    let restored = null;
    try {
      restored = parseWeeklyExamProgress(window.localStorage.getItem(weeklyExamStorageKey(userId, weekStart, selected.id)), weekStart, exams);
    } catch {
      setStorageError("Não foi possível recuperar esta prova. A retomada anterior não foi apagada.");
    }
    setQuestion(null);
    setUnavailable(false);
    remember(restored?.examId === selected.id ? restored : emptyWeeklyExamProgress(weekStart, selected.id));
  }

  async function recordAnswer(answer: QuestionAnswerResult) {
    if (!question || !identifier || question.external_id !== identifier) return;
    setSaving(true);
    try {
      const { data: { user }, error: userError } = await createClient().auth.getUser();
      const current = progressRef.current;
      if (userError || user?.id !== userId || !current || current.examId !== exam?.id) throw new Error("session changed");
      const marked = current.marks[identifier] ?? question.preference?.marked_for_review ?? false;
      remember({ ...current, answers: { ...current.answers, [identifier]: observationFor(question, answer.is_correct, marked) }, unavailable: current.unavailable.filter((id) => id !== identifier) });
    } catch {
      setError("A resposta foi enviada, mas não foi possível atualizar o diagnóstico local. Confira a sessão e recarregue a página antes de continuar.");
    } finally {
      setSaving(false);
    }
  }

  async function recordReview(marked: boolean) {
    if (!question || !identifier || question.external_id !== identifier) return;
    setSaving(true);
    try {
      const { data: { user }, error: userError } = await createClient().auth.getUser();
      const current = progressRef.current;
      if (userError || user?.id !== userId || !current || current.examId !== exam?.id) throw new Error("session changed");
      remember({ ...current, marks: { ...current.marks, [identifier]: marked }, answers: { ...current.answers,
        [identifier]: observationFor(question, current.answers[identifier]?.correct ?? null, marked) } });
    } catch {
      setError("A marcação foi enviada, mas o diagnóstico local não pôde ser atualizado. Confira a sessão e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  function move(cursor: number) {
    if (!progress || !exam || busy || loading) return;
    setQuestion(null);
    setUnavailable(false);
    remember({ ...progress, cursor: Math.max(0, Math.min(cursor, exam.identifiers.length - 1)) });
  }

  function skipUnavailable() {
    if (!progress || !exam || !identifier || busy || loading) return;
    remember({ ...progress, unavailable: [...new Set([...progress.unavailable, identifier])],
      cursor: Math.min(progress.cursor + 1, exam.identifiers.length - 1) });
  }

  if (!exams.length) return <main className="p-6 text-[var(--text-primary)]"><h1 className="text-2xl font-semibold">Prova semanal</h1><p className="mt-3">Nenhum caderno disponível no momento.</p><Link href="/dashboard/questoes" className={buttonClass}>Voltar aos filtros</Link></main>;
  if (!progress || !exam) return <main className="p-6 text-[var(--text-primary)]"><p role="status">Recuperando sua prova semanal…</p></main>;
  const summary = weeklyExamSummary(progress, exam);
  const diagnosis = buildWeeklyDiagnosis(progress);
  const savedAnswer = identifier ? progress.answers[identifier] : null;

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] px-3 py-6 sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="space-y-3">
          <Link href="/dashboard/questoes" className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)]">← PRO Questões</Link>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Sua prova da semana</h1>
          <p className="text-sm text-[var(--text-secondary)]">Resolva uma prova para descobrir o que estudar. Erros e marcações REVISAR! recebem mais tempo no plano abaixo. Semana iniciada em {weekStart.split("-").reverse().join("/")}.</p>
          <p className="text-sm text-[var(--text-secondary)]">Cada caderno reúne as questões disponíveis e pode ser parcial. A retomada semanal fica neste navegador, separada por conta. Suas respostas e marcações são salvas na conta. Você pode trocar de prova e retornar: cada caderno mantém sua retomada local.</p>
          <label className="block">
            <span className="text-sm font-semibold text-[var(--text-secondary)]">Escolher ou retomar prova</span>
            <select value={exam.id} onChange={(event) => chooseExam(event.target.value)} disabled={busy || loading} className="mt-1 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] disabled:opacity-50">
              {exams.map((item) => <option key={item.id} value={item.id}>{item.title} — {item.identifiers.length} questões</option>)}
            </select>
          </label>
        </header>

        {storageError && <p role="alert" className="rounded-xl border border-[var(--border)] p-3 text-sm text-[var(--text-primary)]">{storageError}</p>}
        <section aria-label="Progresso da prova" className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
          <p aria-live="polite" className="font-semibold text-[var(--text-primary)]">{summary.answered} de {summary.total} respondidas · {summary.correct} acertos · {summary.accuracy}% de aproveitamento{summary.unavailable > 0 ? ` · ${summary.unavailable} indisponíveis` : ""}</p>
          <progress value={summary.answered + summary.unavailable} max={summary.total} aria-label="Andamento da prova semanal" className="h-3 w-full accent-[var(--accent)]" />
          {summary.complete && <p className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"><CheckCircle2 size={18} /> Etapa de resolução concluída. Seu diagnóstico e seu plano estão abaixo.{summary.unavailable > 0 ? " Itens indisponíveis foram excluídos do diagnóstico." : ""}</p>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button type="button" disabled={busy || loading || progress.cursor === 0} onClick={() => move(progress.cursor - 1)} className={buttonClass}><ChevronLeft size={17} /> Anterior</button>
            <label className="text-sm text-[var(--text-secondary)]">Ir para questão <select value={progress.cursor} onChange={(event) => move(Number(event.target.value))} disabled={busy || loading} className="min-h-11 max-w-40 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] px-2 text-[var(--text-primary)]">
              {exam.identifiers.map((id, index) => <option key={id} value={index}>{index + 1}{typeof progress.answers[id]?.correct === "boolean" ? " · respondida" : progress.unavailable.includes(id) ? " · indisponível" : ""}</option>)}
            </select></label>
            <button type="button" disabled={busy || loading || progress.cursor >= summary.total - 1} onClick={() => move(progress.cursor + 1)} className={buttonClass}>Próxima <ChevronRight size={17} /></button>
          </div>
        </section>

        {loading && <p role="status" className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Loader2 size={18} className="animate-spin" /> Carregando questão…</p>}
        {error && <div role="alert" className="space-y-3 text-sm text-[var(--text-primary)]"><p>{error}</p><button type="button" onClick={() => setRetry((value) => value + 1)} className={buttonClass}>Tentar novamente</button></div>}
        {!loading && unavailable && <section className="space-y-3 rounded-xl border border-[var(--border)] p-4 text-sm text-[var(--text-primary)]"><h2 className="font-semibold">Questão indisponível</h2><p>Este item pode estar oculto na sua conta ou ter sido retirado do acervo. Ele não entra no diagnóstico.</p><button type="button" onClick={skipUnavailable} className={buttonClass}>Desconsiderar item e seguir</button></section>}
        {!loading && question && question.external_id === identifier && <>
          {typeof savedAnswer?.correct === "boolean" && <p className="text-sm font-semibold text-[var(--text-secondary)]">Resultado registrado nesta semana: {savedAnswer.correct ? "acerto" : "erro"}. Responder novamente atualiza o diagnóstico.</p>}
          <QuestionCard key={`${exam.id}:${question.id}`} question={question} position={progress.cursor + 1} onAnswered={(answer) => { void recordAnswer(answer); }} onReviewChange={(marked) => { void recordReview(marked); }} onBusyChange={setCardBusy} onHidden={async () => { setQuestion(null); setUnavailable(true); }} />
        </>}

        <section aria-labelledby="weekly-diagnosis" className="space-y-3 border-t border-[var(--border)] pt-5">
          <h2 id="weekly-diagnosis" className="text-xl font-bold text-[var(--text-primary)]">Diagnóstico por assunto</h2>
          <p className="text-sm text-[var(--text-secondary)]">{summary.complete ? "Resultado do caderno" : "Diagnóstico parcial, atualizado a cada resposta ou marcação"}. Só as respostas desta prova semanal entram no cálculo. Use o resultado para orientar o estudo; o caderno não cobre necessariamente todo o edital.</p>
          {diagnosis.length === 0 ? <p className="text-sm text-[var(--text-secondary)]">Responda uma questão ou marque REVISAR! para gerar seu primeiro roteiro.</p> : <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full text-left text-sm text-[var(--text-primary)]"><caption className="sr-only">Acertos, erros e marcações por assunto</caption><thead className="bg-[var(--bg-card)]"><tr><th scope="col" className="p-3">Assunto</th><th scope="col" className="p-3">Acertos</th><th scope="col" className="p-3">Erros</th><th scope="col" className="p-3">REVISAR!</th></tr></thead><tbody>{diagnosis.map((topic) => <tr key={topic.id} className="border-t border-[var(--border)]"><th scope="row" className="max-w-xs break-words p-3 font-medium">{topic.subject}</th><td className="p-3">{topic.correct}</td><td className="p-3">{topic.errors}</td><td className="p-3">{topic.marked}</td></tr>)}</tbody></table>
          </div>}
        </section>

        {diagnosis.length > 0 && <section aria-labelledby="weekly-plan" className="space-y-3 border-t border-[var(--border)] pt-5">
          <h2 id="weekly-plan" className="text-xl font-bold text-[var(--text-primary)]">Seu plano de estudos</h2>
          <p className="text-sm text-[var(--text-secondary)]">Roteiro para esta semana, com referência de 3 horas disponíveis. Um erro pesa 3, um acerto pesa 1 e REVISAR! acrescenta 2. Tempos são aproximados e podem ser adaptados à sua rotina.</p>
          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">{diagnosis.map((topic, index) => <li key={topic.id} className="space-y-2 py-4">
            <h3 className="font-semibold text-[var(--text-primary)]">{index + 1}. {topic.subject} · {topic.share}% do foco · cerca de {topic.minutes} min</h3>
            <p className="text-sm text-[var(--text-secondary)]">Releia a teoria ou o resumo do assunto, resolva 5 questões e retorne aos erros e às marcações REVISAR!.</p>
            <div className="flex flex-wrap gap-2"><Link href={weeklyPracticeUrl(topic)} className={buttonClass}>Praticar assunto</Link>{topic.topicId && /^[a-z0-9][a-z0-9_-]*$/i.test(topic.topicId) && <Link href={`/${encodeURIComponent(topic.topicId)}`} className={buttonClass}>Abrir resumo</Link>}<Link href={`${weeklyPracticeUrl(topic)}&revisao=errors`} className={buttonClass}>Rever erros</Link></div>
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-[var(--text-primary)]"><input type="checkbox" checked={progress.completedPlan.includes(topic.id)} onChange={(event) => remember({ ...progress, completedPlan: event.target.checked ? [...progress.completedPlan, topic.id] : progress.completedPlan.filter((id) => id !== topic.id) })} className="h-4 w-4 accent-[var(--accent)]" /> Etapa estudada nesta semana</label>
          </li>)}</ol>
        </section>}
      </div>
    </main>
  );
}
