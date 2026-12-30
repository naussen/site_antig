"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Loader2, Search } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { QuestionListResult } from "@/types/database";
import { examPracticeUrl, examQuestionLabel, groupExamQuestions, projectExamPage } from "./exams-catalog.mjs";
import type { ExamCatalogPage } from "./exams-catalog.mjs";

export function ExamsBrowser({ initialResult, initialError }: { initialResult: ExamCatalogPage; initialError?: string | null }) {
  const [catalog, setCatalog] = useState(initialResult);
  const [draftSearch, setDraftSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);
  const requestId = useRef(0);
  const exams = groupExamQuestions(catalog.items);

  async function load(search: string, append = false) {
    const request = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      // A RPC mantém a autorização, publicação e preferências do usuário.
      // Sem RPC de metadados, cada solicitação é limitada a 20 questões.
      const response = await createClient().rpc("list_questions_filtered_v2", {
        p_limit: 20, p_after_id: append ? catalog.next_cursor : null,
        p_search: search || null, p_discipline_slug: null, p_topic_id: null,
        p_subtopic_id: null, p_exam_board: null, p_exam_year: null,
        p_question_identifier: null, p_include_hidden: false,
      });
      if (response.error || !response.data) throw new Error("catalog unavailable");
      if (request !== requestId.current) return;
      const page = projectExamPage(response.data as QuestionListResult);
      setCatalog((previous) => ({ ...page, items: append ? [...previous.items, ...page.items] : page.items }));
      setActiveSearch(search);
    } catch {
      if (request === requestId.current) setError("Não foi possível carregar as provas. Tente buscar novamente.");
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  }

  return (
    <section aria-label="Provas anteriores" className="mt-4 min-w-0">
      <h2 className="text-xl font-semibold text-[var(--text-primary)]">Provas anteriores</h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Explore as questões disponíveis por órgão, cargo, banca e ano. Cada lista mostra as questões já carregadas e pode representar apenas parte da prova.</p>
      <form onSubmit={(event) => { event.preventDefault(); void load(draftSearch.trim()); }} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-[var(--text-secondary)]">Buscar órgão ou cargo</span>
          <input value={draftSearch} onChange={(event) => setDraftSearch(event.target.value)} maxLength={200} disabled={loading}
            placeholder="Digite o órgão, cargo ou banca"
            className="mt-1 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]" />
        </label>
        <button type="submit" disabled={loading} className="inline-flex min-h-11 items-center justify-center gap-2 self-end rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-60">
          {loading ? <Loader2 size={17} className="animate-spin" /> : <Search size={17} />} Buscar provas
        </button>
      </form>
      {error && <p role="alert" className="mt-4 text-sm text-[var(--text-primary)]">{error}</p>}
      <p aria-live="polite" className="mt-4 text-sm text-[var(--text-secondary)]">{exams.length} {exams.length === 1 ? "grupo de prova" : "grupos de provas"} · {catalog.items.length} de {catalog.total_count} {catalog.total_count === 1 ? "questão consultada" : "questões consultadas"}{activeSearch ? ` para “${activeSearch}”` : ""}.</p>
      {exams.length === 0 && <p className="mt-4 text-sm text-[var(--text-secondary)]">Nenhuma prova identificada neste lote. Busque outro órgão ou cargo{catalog.next_cursor ? " ou carregue mais questões" : ""}. Questões sem órgão e cargo completos continuam disponíveis em Filtros.</p>}
      <div className="mt-3 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {exams.map((exam) => {
          const practiceUrl = examPracticeUrl(exam);
          return (
            <details key={exam.key} className="min-w-0 py-4">
              <summary className="cursor-pointer break-words text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                <span className="font-semibold">{exam.institution} — {exam.position}</span>
                <span className="mt-1 block pl-4 text-sm text-[var(--text-secondary)]">{exam.board} · {exam.year ?? "Ano não informado"}{exam.notebook ? ` · Caderno ${exam.notebook}` : ""} · {exam.questions.length} {exam.questions.length === 1 ? "questão localizada" : "questões localizadas"}</span>
              </summary>
              <div className="mt-3 space-y-3 pl-4">
                {practiceUrl && <div>
                  <Link href={practiceUrl} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] underline">Estudar com estes filtros</Link>
                  <p className="text-xs text-[var(--text-secondary)]">Busca por órgão e cargo, com banca e ano quando informados. Confira os resultados: a busca pode incluir questões de outros cadernos.</p>
                </div>}
                <ul aria-label={`Questões disponíveis de ${exam.institution}`} className="flex flex-wrap gap-2">
                  {exam.questions.map((question, index) => <li key={question.id}>
                    <Link prefetch={false} href={`/dashboard/questoes?${new URLSearchParams({ id: question.id })}`} className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border)] px-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">{examQuestionLabel(question.external_id, index + 1)}</Link>
                  </li>)}
                </ul>
              </div>
            </details>
          );
        })}
      </div>
      {catalog.next_cursor && <button type="button" disabled={loading} onClick={() => void load(activeSearch, true)} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 text-sm font-semibold text-[var(--text-primary)] disabled:opacity-60">
        {loading && <Loader2 size={17} className="animate-spin" />} Carregar mais questões para localizar provas
      </button>}
    </section>
  );
}
