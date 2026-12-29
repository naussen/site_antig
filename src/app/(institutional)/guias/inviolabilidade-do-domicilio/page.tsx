import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.inviolabilidadeDoDomicilio;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 5º, X e XI"
      lead="Um mandado judicial e um pedido de socorro permitem entrar em casa durante a madrugada nas mesmas condições?"
      sections={[
        ["A regra protege o morador", "A Constituição protege a intimidade e a vida privada. Para a entrada na casa, o inciso XI toma como referência o consentimento de quem mora ali."],
        ["Quando há ordem judicial", "Sem consentimento, a determinação judicial permite a entrada durante o dia. O texto do inciso XI não fixa horários no relógio."],
        ["Situações de emergência", "Flagrante delito, desastre e prestação de socorro são hipóteses autônomas. A restrição ao período diurno prevista para a ordem judicial não se estende a elas."],
      ]}
      example="À noite, vizinhos ouvem um pedido de ajuda e veem uma pessoa caída dentro da casa. Podem entrar para prestar socorro mesmo que ela não consiga abrir a porta."
      questions={[
        ["A ordem judicial, por si só, permite a entrada forçada em qualquer horário.", false, "O art. 5º, XI, limita a entrada fundada apenas nessa ordem ao período diurno."],
        ["Em caso de desastre, a Constituição admite entrada sem consentimento à noite.", true, "O desastre é uma das exceções sem restrição de horário no art. 5º, XI."],
      ]}
    />
  );
}
