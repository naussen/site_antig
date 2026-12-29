import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { LandingPageContent } from "@/components/landing/landing-page-content";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const HOME_TITLE = "PRO Concursos — Plataforma de estudos para concursos públicos";
const HOME_DESCRIPTION =
  "Resumos, questões comentadas e legislação para concursos. Conheça a promoção de lançamento de um mês grátis com Google e SMS brasileiro.";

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
