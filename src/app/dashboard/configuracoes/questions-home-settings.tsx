"use client";

import { useActionState } from "react";
import { saveQuestionsHome, type QuestionsHomeState } from "./questions-home-action";

const INITIAL_STATE: QuestionsHomeState = { status: "idle" };

export function QuestionsHomeSettings({ selectedHome }: { selectedHome: "filtros" | "provas" }) {
  const [state, formAction, pending] = useActionState(saveQuestionsHome, INITIAL_STATE);

  return (
    <section aria-labelledby="questions-home-title" className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-7">
      <h2 id="questions-home-title" className="font-bold text-[var(--text-primary)]">Página inicial do PRO Questões</h2>
      <p id="questions-home-description" className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
        Escolha o que abrir ao entrar no PRO Questões. Links diretos para questões e filtros continuam abrindo o destino solicitado. A escolha fica salva na sua conta.
      </p>
      <form action={formAction} className="mt-4">
        <fieldset disabled={pending} aria-describedby="questions-home-description" className="grid gap-3 sm:grid-cols-2">
          <legend className="sr-only">Abrir PRO Questões em</legend>
          {[
            { value: "filtros", label: "Filtros", detail: "Escolher questões por disciplina, banca e outros filtros" },
            { value: "provas", label: "Provas anteriores", detail: "Encontrar questões de provas anteriores por órgão ou cargo" },
          ].map(({ value, label, detail }) => (
            <label key={value} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent)]">
              <input type="radio" name="questionsHome" value={value} defaultChecked={selectedHome === value} className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]" />
              <span className="min-w-0">
                <strong className="block text-sm text-[var(--text-primary)]">{label}</strong>
                <span className="mt-1 block text-xs leading-5 text-[var(--text-muted)]">{detail}</span>
              </span>
            </label>
          ))}
        </fieldset>
        {state.message && (
          <p role={state.status === "error" ? "alert" : "status"} className="mt-4 text-sm leading-6 text-[var(--text-primary)]">{state.message}</p>
        )}
        <div className="mt-5 flex justify-end">
          <button type="submit" disabled={pending} aria-busy={pending} className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50">
            {pending ? "Salvando..." : "Salvar página inicial do PRO Questões"}
          </button>
        </div>
      </form>
    </section>
  );
}
