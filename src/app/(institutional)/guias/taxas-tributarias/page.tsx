import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.taxasTributarias;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 77 a 80"
      lead="É possível cobrar taxa de alguém que não chegou a usar um serviço público?"
      sections={[
        ["Dois fundamentos", "A taxa pode decorrer do exercício regular do poder de polícia, como a fiscalização de atividades sujeitas a restrições legais. A outra hipótese é a utilização efetiva ou potencial de serviço público específico e divisível."],
        ["O que significa divisível?", "Um serviço é específico quando pode ser destacado em unidades autônomas de intervenção, utilidade ou necessidade pública. É divisível quando cada usuário pode utilizá-lo separadamente."],
        ["Uso efetivo ou potencial", "No uso efetivo, o contribuinte usufrui do serviço. Para o uso potencial, o serviço deve ser de utilização compulsória e estar à disposição mediante atividade administrativa em funcionamento."],
      ]}
      example="Um município anuncia um serviço obrigatório que começará a funcionar no ano seguinte. O anúncio, sozinho, ainda não permite cobrar taxa com fundamento na utilização potencial."
      questions={[
        ["O CTN admite taxa fundada no exercício regular do poder de polícia.", true, "Essa hipótese consta dos arts. 77 e 78."],
        ["Para caracterizar uso potencial basta incluir o serviço em um plano futuro.", false, "O art. 79, I, b, exige atividade administrativa em efetivo funcionamento."],
      ]}
    />
  );
}
