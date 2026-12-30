"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { QuestionListItem, QuestionListResult } from "@/types/database";
import { QuestionCard } from "../question-card";
import { groupReviewQuestions, loadReviewPage, removeReviewMark } from "./review-data.mjs";

interface Props {
  initialResult: QuestionListResult | null;
  initialError: string | null;
}

const BUTTON = "inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50";

export function ReviewQuestionsClient({ initialResult, initialError }: Props) {
  const [questions, setQuestions] = useState<QuestionListItem[]>(initialResult?.items ?? []);
  const [cursor, setCursor] = useState(initialResult?.next_cursor ?? null);
  const [total, setTotal] = useState(initialResult?.total_count ?? 0);
  const [loaded, setLoaded] = useState(initialResult !== null);
  const [error, setError] = useState(initialError);
  const [message, setMessage] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [cardBusy, setCardBusy] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const requestBusy = useRef(false);
  const resolverHeading = useRef<HTMLHeadingElement>(null);
  const selected = questions.find(({ id }) => id === selectedId);
  const busy = loading || pendingId !== null || cardBusy;

  useEffect(() => {
    if (selectedId) {
      resolverHeading.current?.focus({ preventScroll: true });
      resolverHeading.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedId]);

  async function loadMore() {
    if (requestBusy.current || cardBusy) return;
    requestBusy.current = true;
    setLoading(true);
    setError(null);
    try {
      const result = await loadReviewPage(createClient(), loaded ? cursor : null);
      setQuestions((current) => {
        const existing = new Set(current.map(({ id }) => id));
        return [...current, ...result.items.filter(({ id }) => !existing.has(id))];
      });
      setCursor(result.next_cursor);
      setTotal(result.total_count);
      setLoaded(true);
    } catch {
      setError("Não foi possível carregar as questões para revisão. Tente novamente.");
    } finally {
      requestBusy.current = false;
      setLoading(false);
    }
  }

  function removeFromList(questionId: string) {
    setQuestions((current) => current.filter(({ id }) => id !== questionId));
    setTotal((current) => Math.max(0, current - 1));
    if (selectedId === questionId) setSelectedId(null);
    setMessage("Questão retirada da revisão. A alteração foi salva na sua conta.");
  }

  async function unmark(questionId: string) {
    if (requestBusy.current || cardBusy) return;
    requestBusy.current = true;
    setPendingId(questionId);
    setError(null);
    setMessage(null);
    try {
      await removeReviewMark(createClient(), questionId);
      removeFromList(questionId);
    } catch {
      setError("Não foi possível desmarcar a questão. Tente novamente.");
    } finally {
      requestBusy.current = false;
      setPendingId(null);
    }
  }

  return (
    <div className="mt-6 min-w-0 space-y-6">
      {error && <div role="alert" className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 text-sm leading-6 text-[var(--text-primary)]">{error}{!loaded && <button type="button" disabled={busy} onClick={() => void loadMore()} className={`${BUTTON} ml-3`}>Tentar novamente</button>}</div>}
      {message && <p role="status" className="text-sm leading-6 text-[var(--text-secondary)]">{message}</p>}

      {selected && (
        <section aria-label="Resolver questão marcada" className="min-w-0 space-y-3">
          <h2 ref={resolverHeading} tabIndex={-1} className="scroll-mt-6 text-lg font-bold text-[var(--text-primary)]">Resolver questão marcada</h2>
          <button type="button" disabled={busy} className={BUTTON} onClick={() => setSelectedId(null)}>Voltar à lista de revisão</button>
          <QuestionCard
            key={selected.id}
            question={selected}
            position={questions.findIndex(({ id }) => id === selected.id) + 1}
            onBusyChange={setCardBusy}
            onAnswered={(answer) => setQuestions((current) => current.map((question) => question.id === selected.id ? { ...question, latest_attempt: { is_correct: answer.is_correct, answered_at: answer.answered_at } } : question))}
            onReviewChange={(marked) => { if (!marked) removeFromList(selected.id); }}
            onHidden={async () => { setMessage("Questão ocultada na busca comum. Ela continua disponível aqui enquanto estiver marcada para revisão."); }}
          />
        </section>
      )}

      {loaded && questions.length === 0 && !cursor && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] p-7 text-center text-[var(--text-secondary)]">
          <h2 className="font-bold text-[var(--text-primary)]">Nenhuma questão marcada para revisar</h2>
          <p className="mt-2 text-sm leading-6">Use REVISAR! nos cartões do PRO Questões para reuni-los nesta área.</p>
          <Link href="/dashboard/questoes" className={`${BUTTON} mt-4`}>Escolher questões</Link>
        </div>
      )}

      {loaded && (questions.length > 0 || cursor) && (
        <>
          <p className="text-sm leading-6 text-[var(--text-muted)]">{questions.length} de {Math.max(total, questions.length)} questões marcadas carregadas.{cursor ? " Carregue mais para ver as demais disciplinas e questões." : " Todas as questões disponíveis foram carregadas."}</p>
          {groupReviewQuestions(questions).map((group) => (
            <section key={group.slug} aria-label={group.name} className="min-w-0">
              <h2 className="mb-3 text-lg font-bold text-[var(--text-primary)]">{group.name} <span className="text-sm font-normal text-[var(--text-muted)]">({group.questions.length} carregadas)</span></h2>
              <ul className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                {group.questions.map((question) => (
                  <li key={question.id} className="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="break-words text-sm font-bold text-[var(--text-primary)]">{question.subject || "Questão"}</h3>
                      <p className="mt-1 break-words text-xs leading-5 text-[var(--text-muted)]">{[question.exam_board, question.exam_year, question.institution, question.position_name].filter(Boolean).join(" · ") || "Prova não informada"}</p>
                      {question.latest_attempt && <p className="mt-1 text-xs text-[var(--text-secondary)]">Última resposta: {question.latest_attempt.is_correct ? "certa" : "errada"}</p>}
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button type="button" disabled={busy} className={BUTTON} onClick={() => { setSelectedId(question.id); setMessage(null); }}>Resolver</button>
                      <button type="button" disabled={busy} className={BUTTON} onClick={() => void unmark(question.id)}>{pendingId === question.id ? "Salvando..." : "Retirar da revisão"}</button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {cursor && <button type="button" disabled={busy} onClick={() => void loadMore()} className={`${BUTTON} w-full`}>{loading ? "Carregando..." : "Carregar mais questões marcadas"}</button>}
        </>
      )}
    </div>
  );
}
