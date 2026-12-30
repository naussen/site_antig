"use server";

import { revalidatePath } from "next/cache";
import { requireContentAccess } from "@/lib/content-access";
import { loadFeaturedLawOptions } from "@/lib/featured-laws-data";
import { parseFeaturedLaws } from "@/lib/featured-laws.mjs";

export type FeaturedLawsState = { status: "idle" | "success" | "error"; message?: string };

export async function saveFeaturedLaws(_previous: FeaturedLawsState, formData: FormData): Promise<FeaturedLawsState> {
  const { supabase } = await requireContentAccess();
  const slugs = parseFeaturedLaws(formData.getAll("featuredLaw"));
  if (!slugs) return { status: "error", message: "Selecione até 5 leis diferentes, além da Constituição Federal." };
  const { laws, available } = await loadFeaturedLawOptions(supabase);
  const published = new Set(laws.map((law) => law.slug));
  if (!available || slugs.some((slug) => !published.has(slug))) {
    return { status: "error", message: "Não foi possível confirmar as leis disponíveis. Atualize a página e tente novamente." };
  }
  const { error } = await supabase.auth.updateUser({ data: { pro_featured_laws: slugs } });
  if (error) return { status: "error", message: "Não foi possível salvar os destaques. Tente novamente." };
  revalidatePath("/dashboard/configuracoes");
  return { status: "success", message: "Destaques salvos. Abra o PRO LEGIS para ver sua seleção." };
}
