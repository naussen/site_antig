"use client";

import { useActionState, useState } from "react";
import { saveDashboardPreferences } from "@/app/actions/dashboard-preferences";

const INITIAL_STATE = { status: "idle" } as const;

type PreferencesFormProps = {
  children: React.ReactNode;
};

export function PreferencesForm({ children }: PreferencesFormProps) {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [state, formAction, pending] = useActionState(
    saveDashboardPreferences,
    INITIAL_STATE,
  );

  return (
    <form
      action={formAction}
      onChange={() => setHasUnsavedChanges(true)}
      onSubmit={() => setHasUnsavedChanges(false)}
      // React resets uncontrolled fields after an action; keep the user's choices visible.
      onReset={(event) => event.preventDefault()}
      className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-7"
    >
      {children}
      {!pending && !hasUnsavedChanges && state.status !== "idle" && (
        <p
          role={state.status === "error" ? "alert" : "status"}
          className="mt-4 text-sm leading-6 text-[var(--text-secondary)]"
        >
          {state.status === "success"
            ? "Preferências salvas. Você pode continuar nas configurações ou sair pelo menu."
            : state.message}
        </p>
      )}
    </form>
  );
}
