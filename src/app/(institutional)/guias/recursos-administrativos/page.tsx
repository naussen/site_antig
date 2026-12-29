import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.recursosAdministrativos;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 56 a 61"
      lead="Os números 5, 10 e 30 aparecem em momentos diferentes do recurso administrativo. Para evitar a troca, comece identificando quem deve agir em cada etapa."
      sections={[
        ["Quem recorre e para quem?", "O interessado pode contestar a legalidade ou o mérito da decisão. Deve expor os fundamentos do pedido à própria autoridade que decidiu. Salvo prazo legal específico, há dez dias para recorrer, contados da ciência ou divulgação oficial da decisão."],
        ["Quando o recurso sobe?", "Se não reconsiderar a decisão em cinco dias, a autoridade encaminha o recurso à superior. Em regra, a tramitação limita-se a três instâncias administrativas. O órgão competente tem até 30 dias a partir do recebimento dos autos para julgar, salvo prazo legal distinto. Pode prorrogar por igual período com justificativa expressa."],
        ["O ato fica suspenso?", "Em regra, recorrer não suspende os efeitos do ato. Se a execução trouxer risco justificado de prejuízo de difícil ou incerta reparação, a autoridade que decidiu ou a imediatamente superior pode suspender os efeitos, por iniciativa própria ou a pedido."],
      ]}
      example="Uma questão concede cinco dias ao particular para recorrer e dez à autoridade para reconsiderar. Os destinatários estão invertidos. Pela regra geral, são dez para interpor e cinco para reconsiderar."
      questions={[
        ["A discordância quanto ao mérito da decisão administrativa basta como fundamento para recorrer.", true, "O art. 56 admite razões de mérito e também razões de legalidade."],
        ["O prazo geral para julgar o recurso começa no dia em que o recorrente redige a petição.", false, "O art. 59, § 1º, toma como referência o recebimento dos autos pelo órgão competente."],
      ]}
    />
  );
}
