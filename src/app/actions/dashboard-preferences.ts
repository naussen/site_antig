"use server";

import { revalidatePath } from "next/cache";
import {
  getSafeSupabaseErrorCode,
  isMissingColumnError,
  isMissingTableError,
} from "@/lib/supabase/errors";
import { requireContentAccess } from "@/lib/content-access";
import { parseStartPageSelection, START_PAGE_QUESTIONS, START_PAGE_RESUMOS } from "@/lib/user-start-page.mjs";

export type SaveDashboardPreferencesState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function saveDashboardPreferences(
  _previousState: SaveDashboardPreferencesState,
  formData: FormData,
): Promise<SaveDashboardPreferencesState> {
  const { supabase, user } = await requireContentAccess();

  const { data: topics, error: topicsError } = await supabase
    .from("topics")
    .select("discipline")
    .is("archived_at", null);

  if (topicsError) {
    return { status: "error", message: "Não foi possível validar as disciplinas disponíveis. Tente novamente." };
  }

  const availableDisciplines = Array.from(
    new Set((topics ?? []).map((topic) => topic.discipline || "Geral"))
  );
  const availableSet = new Set(availableDisciplines);
  const selectedDisciplines = Array.from(
    new Set(
      formData
        .getAll("disciplines")
        .filter((value): value is string => typeof value === "string")
        .map((value) => value.trim())
        .filter((value) => availableSet.has(value))
    )
  );

  const showAll =
    selectedDisciplines.length === 0 ||
    selectedDisciplines.length === availableDisciplines.length;
  const hasStartPage = formData.has("startPage");
  const { startModule, startDiscipline } = parseStartPageSelection(
    formData.get("startPage"),
  );

  const { error } = await supabase.from("user_dashboard_preferences").upsert(
    {
      user_id: user.id,
      visible_disciplines: showAll ? null : selectedDisciplines,
      ...(hasStartPage && {
        start_module: startModule === START_PAGE_QUESTIONS ? START_PAGE_RESUMOS : startModule,
        start_discipline: startDiscipline,
      }),
    },
    { onConflict: "user_id" }
  );

  if (error) {
    const preferencesSchemaUnavailable =
      isMissingTableError(error, "user_dashboard_preferences")
      || isMissingColumnError(error, "start_module")
      || isMissingColumnError(error, "start_discipline");

    console.error("Falha ao salvar preferências do Dashboard.", {
      code: getSafeSupabaseErrorCode(error),
      category: preferencesSchemaUnavailable
        ? "schema_unavailable"
        : "query_failed",
    });

    if (preferencesSchemaUnavailable) {
      return { status: "error", message: "As preferências estão temporariamente indisponíveis. Tente novamente mais tarde." };
    }

    return { status: "error", message: "Não foi possível salvar as preferências. Tente novamente." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/configuracoes");

  const questionsStartPage = startModule === START_PAGE_QUESTIONS ? START_PAGE_QUESTIONS : null;
  const savedQuestionsStartPage = user.user_metadata?.pro_start_page === START_PAGE_QUESTIONS
    ? START_PAGE_QUESTIONS
    : null;
  if (hasStartPage && questionsStartPage !== savedQuestionsStartPage) {
    const { error: metadataError } = await supabase.auth.updateUser({
      data: { pro_start_page: questionsStartPage },
    });
    if (metadataError) {
      return {
        status: "error",
        message: "As disciplinas foram salvas, mas não foi possível atualizar a página inicial. Tente novamente.",
      };
    }
  }

  return { status: "success" };
}
