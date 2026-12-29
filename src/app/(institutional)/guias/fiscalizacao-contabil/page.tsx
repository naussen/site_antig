import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.fiscalizacaoContabil;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, arts. 70 e 71, I e II"
      lead="A questão diz que o Tribunal de Contas da União julga as contas anuais do presidente da República. Qual verbo está errado?"
      sections={[
        ["Quem fiscaliza", "O Congresso Nacional exerce o controle externo com auxílio do TCU. Cada Poder também tem seu sistema de controle interno. A fiscalização alcança aspectos contábeis, financeiros, orçamentários, operacionais e patrimoniais."],
        ["Contas anuais do presidente", "O TCU aprecia as contas prestadas anualmente pelo presidente da República e elabora parecer prévio em sessenta dias a partir do recebimento."],
        ["Contas de administradores", "O tribunal julga as contas de administradores e demais responsáveis por recursos públicos federais abrangidos pelo art. 71, II. A prestação de contas também pode alcançar particulares que gerenciem dinheiro público."],
      ]}
      example="Em uma questão, compare as contas anuais presidenciais com as de um gestor de autarquia federal. Para as primeiras, marque parecer prévio. Para as do gestor, julgamento pelo TCU."
      questions={[
        ["O prazo constitucional para o parecer prévio começa com o recebimento das contas presidenciais.", true, "O art. 71, I, conta sessenta dias do recebimento."],
        ["Apenas pessoas jurídicas de direito público estão obrigadas a prestar contas.", false, "O art. 70, parágrafo único, também alcança pessoas físicas e pessoas jurídicas privadas nas situações previstas."],
      ]}
    />
  );
}
