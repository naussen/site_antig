import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { LandingPageContent } from "@/components/landing/landing-page-content";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const HOME_TITLE = "Resumos e questões comentadas para concursos | PRO Concursos";
const HOME_DESCRIPTION =
  "Estude para concursos públicos com resumos, questões comentadas e legislação. Resolva uma questão de Direito Constitucional grátis, sem cadastro.";

export const metadata = {
  ...createPublicPageMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
    absoluteTitle: true,
  }),
  keywords: [
    "concurso público",
    "direito",
    "estudo",
    "flashcards",
    "questões comentadas",
    "mnemônicos",
    "resumo jurídico",
    "aprovação",
    "mapas mentais",
  ],
};

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return <LandingPageContent />;
}
