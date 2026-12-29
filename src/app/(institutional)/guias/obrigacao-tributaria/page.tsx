import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.obrigacaoTributaria;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 113 a 115"
      lead="Se entregar uma declaração é obrigação acessória, pagar a multa pelo atraso também é?"
      sections={[
        ["Quando o objeto é pagar", "A obrigação principal nasce com o fato gerador. Seu objeto pode ser o pagamento de tributo ou de penalidade pecuniária. A multa entra nessa segunda categoria."],
        ["Quando o objeto é uma conduta", "A legislação tributária pode exigir que a pessoa faça algo ou deixe de fazê-lo no interesse da arrecadação ou da fiscalização. Prestar informações em uma declaração é exemplo de obrigação acessória."],
        ["O efeito do descumprimento", "A conversão em obrigação principal se refere à penalidade pecuniária. Para classificar cada dever, separe a conduta originalmente exigida da consequência financeira de descumpri-la."],
      ]}
      example="Uma empresa entrega a declaração fora do prazo e recebe uma multa prevista em lei. A entrega corresponde ao dever acessório. Pagar a multa é obrigação principal."
      questions={[
        ["Toda obrigação principal tem por objeto exclusivamente um tributo.", false, "O art. 113, § 1º, também inclui a penalidade pecuniária."],
        ["O descumprimento da obrigação acessória gera obrigação principal quanto à penalidade pecuniária.", true, "O art. 113, § 3º, delimita a conversão à penalidade."],
      ]}
    />
  );
}
