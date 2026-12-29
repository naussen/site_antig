import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.solidariedadeTributaria;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 124 e 125"
      lead="Quando há dois devedores solidários, a Fazenda precisa cobrar primeiro de um deles?"
      sections={[
        ["Quem responde", "A solidariedade alcança pessoas com interesse comum na situação que constitui o fato gerador da obrigação principal e pessoas expressamente designadas por lei."],
        ["Sem fila de cobrança", "Não há benefício de ordem. Isso significa que um devedor solidário não pode exigir que o Fisco tente receber de outro antes de cobrá-lo."],
        ["Efeitos sobre os demais", "Salvo regra legal contrária, o pagamento feito por um aproveita aos demais. A interrupção da prescrição também repercute sobre todos. Se a isenção ou remissão for pessoal, os demais continuam solidariamente obrigados pelo saldo."],
      ]}
      example="Dois devedores respondem solidariamente por R$ 900. Um paga R$ 300. Pela regra geral, sem outros acréscimos, o saldo comum fica em R$ 600."
      questions={[
        ["O Fisco deve esgotar a cobrança contra o primeiro devedor antes de procurar o segundo.", false, "O art. 124, parágrafo único, afasta o benefício de ordem."],
        ["Em regra, a interrupção da prescrição contra um dos obrigados prejudica os demais.", true, "O art. 125, III, estende o efeito a todos, salvo disposição legal em contrário."],
      ]}
    />
  );
}
