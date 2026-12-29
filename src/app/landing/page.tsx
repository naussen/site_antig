import { LandingPageContent } from "@/components/landing/landing-page-content";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

export const metadata = createPublicPageMetadata({
  title: "PRO Concursos — Plataforma de estudos para concursos públicos",
  description:
    "Resumos, questões comentadas e legislação para concursos. Conheça a promoção de lançamento de um mês grátis com Google e SMS brasileiro.",
  path: "/",
  absoluteTitle: true,
});

/**
 * Landing pública do ecossistema PRO Concursos.
 * Acessível em /landing mesmo estando autenticado — sem redirect.
 */
export default function LandingPreviewPage() {
  return <LandingPageContent />;
}
