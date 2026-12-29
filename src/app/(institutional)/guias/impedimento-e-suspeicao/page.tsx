import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.impedimentoESuspeicao;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 18 a 21"
      lead="Um servidor é amigo íntimo do interessado. Outro prestou depoimento como testemunha no mesmo processo. A Lei 9.784/1999 dá tratamento diferente aos dois vínculos."
      sections={[
        ["Situações de impedimento", "Há impedimento quando o agente tem interesse direto ou indireto na matéria. Também entram aqui a participação como perito, testemunha ou representante e o litígio judicial ou administrativo com o interessado ou com seu cônjuge ou companheiro."],
        ["O que o agente precisa fazer?", "O servidor ou a autoridade impedida deve comunicar a situação à autoridade competente e deixar de atuar. O silêncio sobre o impedimento constitui falta grave para fins disciplinares. Não cabe esperar que o interessado descubra a situação."],
        ["Como reconhecer a suspeição?", "Amizade íntima ou inimizade notória permitem alegar suspeição. A regra alcança o interessado e também seu cônjuge, companheiro, parentes e afins até o terceiro grau. Se a alegação for rejeitada, cabe recurso sem efeito suspensivo."],
      ]}
      example="Uma servidora está designada para atuar como perita no processo que deveria decidir. Mesmo antes da perícia, há impedimento. O art. 18, II, abrange tanto a participação já ocorrida quanto a futura."
      questions={[
        ["A amizade íntima com o interessado é classificada no art. 20 como causa de suspeição.", true, "O art. 20 reúne amizade íntima e inimizade notória entre as hipóteses que permitem alegar suspeição."],
        ["Recorrer da rejeição da suspeição suspende automaticamente a tramitação.", false, "O art. 21 permite recorrer, mas expressamente afasta o efeito suspensivo."],
      ]}
    />
  );
}
