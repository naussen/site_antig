import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.suspensaoDoCreditoTributario;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 151 e 155-A"
      lead="O contribuinte que parcela um débito pode deixar de entregar as declarações relacionadas a ele?"
      sections={[
        ["O que fica suspenso", "A suspensão impede a exigência do crédito enquanto durar a causa suspensiva. Entre as hipóteses do art. 151 estão a moratória, o depósito integral, a concessão de liminar em mandado de segurança e o parcelamento."],
        ["Depósito ou parcelamento?", "Na hipótese de depósito, o CTN exige o montante integral. Já o parcelamento é concedido nas condições de lei específica e, salvo previsão legal em contrário, mantém a incidência de juros e multas."],
        ["Deveres que permanecem", "A suspensão não dispensa o cumprimento das obrigações acessórias dependentes da obrigação principal alcançada ou dela decorrentes. Verifique separadamente o que se deve pagar e o que se deve informar."],
      ]}
      example="Uma empresa obtém parcelamento e ainda precisa entregar uma declaração referente ao tributo. O parcelamento, por si só, não elimina esse dever de informar."
      questions={[
        ["O depósito de apenas metade do montante satisfaz a hipótese do art. 151, II.", false, "O inciso II exige depósito do montante integral."],
        ["Em regra, o parcelamento não exclui juros nem multas.", true, "O art. 155-A, § 1º, mantém sua incidência salvo disposição legal em contrário."],
      ]}
    />
  );
}
