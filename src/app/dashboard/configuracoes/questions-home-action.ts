"use server";

import { revalidatePath } from "next/cache";
import { requireContentAccess } from "@/lib/content-access";
import { parseQuestionsHome } from "@/lib/questions-home.mjs";

export type QuestionsHomeState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function saveQuestionsHome(
  _previousState: QuestionsHomeState,
  formData: FormData,
): Promise<QuestionsHomeState> {
  const { supabase } = await requireContentAccess();
  const selection = formData.get("questionsHome");

  if (selection !== "filtros" && selection !== "provas") {
    return { status: "error", message: "Escolha uma página inicial do PRO Questões." };
  }

  const questionsHome = parseQuestionsHome(selection);
  // updateUser mescla esta chave aos metadados da própria conta.
  const { error } = await supabase.auth.updateUser({
    data: { pro_questions_home: questionsHome },
  });

  if (error) {
    return { status: "error", message: "Não foi possível salvar a página inicial do PRO Questões. Tente novamente." };
  }

  revalidatePath("/dashboard/configuracoes");
  revalidatePath("/dashboard/questoes");

  return {
    status: "success",
    message: `Página inicial do PRO Questões salva: ${questionsHome === "provas" ? "Provas anteriores" : "Filtros"}.`,
  };
}
