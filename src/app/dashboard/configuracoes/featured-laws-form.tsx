"use client";

import { useActionState, useState } from "react";
import type { FeaturedLawOption } from "@/lib/featured-laws-data";
import { MAX_FEATURED_LAWS } from "@/lib/featured-laws.mjs";
import { saveFeaturedLaws, type FeaturedLawsState } from "./featured-laws-action";

const INITIAL_STATE: FeaturedLawsState = { status: "idle" };

export function FeaturedLawsForm({ laws, selected, available }: { laws: FeaturedLawOption[]; selected: string[]; available: boolean }) {
  const [selection, setSelection] = useState(selected);
  const [query, setQuery] = useState("");
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
  const search = normalize(query.trim());
  const matches = (law: FeaturedLawOption) => normalize(`${law.name} ${law.acronym ?? ""}`).includes(search);
  const [state, action, pending] = useActionState(saveFeaturedLaws, INITIAL_STATE);
  return (
    <section id="leis-em-destaque" aria-labelledby="featured-laws-title" className="scroll-mt-6 mt-6 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-7">
      <h2 id="featured-laws-title" className="font-bold text-[var(--text-primary)]">Leis em destaque no PRO Legis</h2>
      <p id="featured-laws-description" className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">A Constituição Federal fica sempre em destaque. Escolha até 5 outras leis publicadas. O catálogo completo continua disponível.</p>
      <form action={action} className="mt-4">
        <div className="mb-4 flex items-end gap-3">
          <label className="block min-w-0 flex-1 text-sm text-[var(--text-primary)]">Buscar lei por nome ou sigla
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="mt-2 block w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]" />
          </label>
          {query && <button type="button" onClick={() => setQuery("")} className="shrink-0 rounded-lg px-2 py-2 text-sm font-bold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">Limpar busca</button>}
        </div>
        <fieldset disabled={pending || !available} aria-describedby="featured-laws-description" className="min-w-0">
          <legend className="sr-only">Selecionar leis em destaque</legend>
          <div className="preferences-list grid gap-3 sm:grid-cols-2">
            {laws.map((law) => (
              <label key={law.slug} hidden={!matches(law)} className={`${matches(law) ? "flex" : "hidden"} items-start gap-3 rounded-xl border border-[var(--border)] p-3 text-sm text-[var(--text-primary)]`}>
                <input type="checkbox" name="featuredLaw" value={law.slug} checked={selection.includes(law.slug)} disabled={!selection.includes(law.slug) && selection.length >= MAX_FEATURED_LAWS} onChange={(event) => setSelection((previous) => event.target.checked ? [...previous, law.slug] : previous.filter((slug) => slug !== law.slug))} className="mt-1 shrink-0 accent-[var(--accent)]" />
                <span className="min-w-0 break-words">{law.name}{law.acronym ? ` (${law.acronym})` : ""}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {available && laws.length > 0 && !laws.some(matches) && <p role="status" className="mt-3 text-sm text-[var(--text-secondary)]">Nenhuma lei encontrada. Tente outro nome ou sigla.</p>}
        <p aria-live="polite" className="mt-3 text-sm text-[var(--text-secondary)]">{!available ? "O catálogo está indisponível. Tente novamente mais tarde." : !laws.length ? "Nenhuma outra lei publicada disponível para selecionar." : `${selection.length} de ${MAX_FEATURED_LAWS} leis selecionadas.`}</p>
        {state.message && <p role={state.status === "error" ? "alert" : "status"} className="mt-3 text-sm text-[var(--text-primary)]">{state.message}</p>}
        <div className="mt-5 flex justify-end">
          <button type="submit" disabled={pending || !available} aria-busy={pending} className="cursor-pointer rounded-xl bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50">{pending ? "Salvando..." : "Salvar leis em destaque"}</button>
        </div>
      </form>
    </section>
  );
}
