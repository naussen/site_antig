"use client";

const SUGGESTIONS = [
  "auditor fiscal",
  "técnico judiciário",
  "analista judiciário",
  "juiz de direito",
  "delegado de polícia",
  "agente de polícia",
];

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function ExamSuggestions({ activeSearch, onSelect }: {
  activeSearch: string;
  onSelect: (term: string) => void;
}) {
  const active = normalizeSearch(activeSearch);

  return (
    <div className="mt-3 min-w-0" role="group" aria-label="Sugestões de busca por cargo">
      <p className="text-sm text-[var(--text-secondary)]">Sugestões de cargos</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {SUGGESTIONS.map((term) => (
          <button key={term} type="button" onClick={() => onSelect(term)}
            aria-pressed={active === normalizeSearch(term)}
            className="min-h-11 max-w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-left text-sm break-words text-[var(--text-primary)] hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] aria-pressed:border-[var(--accent)] aria-pressed:text-[var(--accent)]">
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
