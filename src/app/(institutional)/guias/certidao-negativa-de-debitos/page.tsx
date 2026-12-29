import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.certidaoNegativaDeDebitos;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 205 a 207"
      lead="Uma empresa com crédito tributário ainda não vencido pode comprovar regularidade fiscal?"
      sections={[
        ["Pedido de certidão negativa", "A lei pode exigir certidão negativa como prova de quitação. O requerimento deve identificar o interessado, seu domicílio fiscal, o ramo de atividade e o período abrangido. O prazo de fornecimento é de dez dias da entrada do pedido na repartição."],
        ["Três hipóteses de equivalência", "A certidão pode registrar créditos e ter os mesmos efeitos da negativa. Isso ocorre com créditos ainda não vencidos, em cobrança executiva com penhora efetivada ou com exigibilidade suspensa."],
        ["Quando a prova é dispensada", "O art. 207 dispensa a prova para ato indispensável a evitar a perda de um direito por caducidade. Os participantes respondem pelo eventual tributo, juros de mora e penalidades cabíveis, ressalvadas as infrações de responsabilidade pessoal do infrator."],
      ]}
      example="Uma empresa tem apenas um débito que vence no próximo mês. A certidão pode mencionar esse crédito e produzir os mesmos efeitos da negativa."
      questions={[
        ["Crédito com exigibilidade suspensa admite certidão com efeitos de negativa.", true, "O art. 206 inclui essa hipótese."],
        ["O simples início da cobrança executiva já satisfaz a hipótese de penhora prevista no CTN.", false, "O art. 206 exige que a penhora tenha sido efetivada nessa hipótese."],
      ]}
    />
  );
}
