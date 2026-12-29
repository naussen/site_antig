import { LandingPageContent } from "@/components/landing/landing-page-content";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

export const metadata = createPublicPageMetadata({
  title: "Resumos e questões comentadas para concursos | PRO Concursos",
  description:
    "Estude para concursos públicos com resumos, questões comentadas e legislação. Resolva uma questão de Direito Constitucional grátis, sem cadastro.",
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
