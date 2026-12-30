"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { searchExams } from "./exam-search.mjs";
import { ExamSuggestions } from "./exam-suggestions";
import type { ExamSummary } from "./exam-loader";

export function ExamsBrowser({ exams, initialSearch }: { exams: ExamSummary[] | null; initialSearch: string }) {
  const [draft, setDraft] = useState(initialSearch);
  const [query, setQuery] = useState(initialSearch);
  const results = searchExams(exams ?? [], query);

  function apply(value: string) {
    const term = value.trim().replace(/\s+/gu, " ");
    setDraft(term);
    setQuery(term);
    const url = new URL(window.location.href);
    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  if (!exams) return (
    <p role="alert" className="mt-4 text-[var(--text-primary)]">
      Não foi possível carregar as provas. <button type="button" onClick={() => window.location.reload()} className="min-h-11 underline">Tentar novamente</button>
    </p>
  );

  return (
    <section aria-label="Provas anteriores" className="mt-5 min-w-0 text-[var(--text-primary)]">
      <h2 className="text-xl font-semibold">Provas anteriores</h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Busque pelo cargo, órgão, banca ou ano. Cada caderno tem um índice com as questões disponíveis e pode estar incompleto.</p>
      <form onSubmit={event => { event.preventDefault(); apply(draft); }} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Buscar provas por cargo, órgão, banca ou ano</span>
          <input type="search" value={draft} onChange={event => { setDraft(event.target.value); if (!event.target.value) apply(""); }}
            maxLength={200} placeholder="Ex. Auditor fiscal 2023"
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3 text-sm focus-visible:outline-2 focus-visible:outline-[var(--accent)]" />
        </label>
        <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)]">
          <Search size={17} aria-hidden /> Buscar provas
        </button>
      </form>
      <ExamSuggestions activeSearch={query} onSelect={apply} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--text-secondary)]">
        <p aria-live="polite" className="min-w-0 break-words">{results.length} {results.length === 1 ? "caderno" : "cadernos"}{query && <> para “{query}”</>}</p>
        {query && <button className="min-h-11 font-semibold text-[var(--accent)] underline" type="button" onClick={() => apply("")}>Limpar busca</button>}
      </div>
      {!results.length && <p className="mt-3 text-sm">Nenhuma prova encontrada. Tente outro cargo ou órgão. Questões sem identificação de caderno continuam disponíveis em Filtros.</p>}
      <ul className="mt-3 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {results.map(exam => (
          <li key={exam.id}>
            <Link href={{ pathname: "/dashboard/questoes/provas/" + exam.id, query: query ? { q: query } : {} }} prefetch={false}
              className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-xl p-3 hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
              <span className="min-w-0 basis-full break-words sm:flex-1">
                <strong>{exam.institution} — {exam.position}</strong>
                <span className="mt-1 block text-sm text-[var(--text-secondary)]">{exam.board} · {exam.year ?? "Ano não informado"}{exam.notebook && <> · Caderno {exam.notebook}</>} · {exam.count} {exam.count === 1 ? "questão" : "questões"}</span>
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">Ver índice <ArrowRight size={16} aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
