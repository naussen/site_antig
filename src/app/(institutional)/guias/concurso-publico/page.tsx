import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.concursoPublico;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 37, I a V"
      lead="Um edital prevê validade de um ano. A Administração pode prorrogá-la por mais dois?"
      sections={[
        ["Como se ingressa", "A investidura em cargo ou emprego público exige, em regra, aprovação prévia em concurso de provas ou de provas e títulos. O art. 37, II, ressalva os cargos em comissão declarados em lei de livre nomeação e exoneração."],
        ["Prazo e prioridade", "O concurso vale por até dois anos. Admite-se uma única prorrogação por período igual ao inicial. Durante o prazo improrrogável previsto no edital, o aprovado tem prioridade de convocação sobre novos concursados para assumir cargo ou emprego na carreira."],
        ["Confiança e comissão", "Só servidores efetivos exercem funções de confiança. Para cargos em comissão, a lei define os casos, condições e percentuais mínimos de preenchimento por servidores de carreira. Ambos se destinam apenas a direção, chefia e assessoramento."],
      ]}
      example="No edital com validade de um ano, a única prorrogação possível é de mais um ano. O limite de dois anos para o período inicial não autoriza dobrar a duração da prorrogação."
      questions={[
        ["Todo concurso tem validade inicial de dois anos.", false, "O art. 37, III, estabelece um limite máximo e permite prazo menor."],
        ["Uma função de confiança exige que seu ocupante seja servidor efetivo.", true, "O art. 37, V, reserva essas funções a ocupantes de cargo efetivo."],
      ]}
    />
  );
}
