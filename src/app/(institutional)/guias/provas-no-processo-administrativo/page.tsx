import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.provasNoProcessoAdministrativo;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 29, 30 e 36 a 38"
      lead="Quem pede o reconhecimento de um direito precisa provar os fatos alegados. Mas o que acontece se o documento decisivo estiver arquivado em outra repartição?"
      sections={[
        ["Quem produz a prova?", "O art. 36 atribui ao interessado a prova dos fatos que ele alega. Ao mesmo tempo, o órgão responsável deve conduzir a instrução, reunir os dados necessários à decisão e escolher o modo menos oneroso de realizar atos que dependam do interessado."],
        ["Documentos que já estão com a Administração", "Quando o interessado informa que os dados constam de documentos da própria Administração ou de outro órgão administrativo, a unidade encarregada da instrução deve obter os documentos ou suas cópias por iniciativa própria."],
        ["Uma perícia pode ser recusada?", "Antes da decisão, durante a instrução, o interessado pode apresentar documentos, pareceres e pedir diligências ou perícias. A recusa precisa de fundamento. A lei admite rejeitar provas ilícitas, alheias ao assunto, desnecessárias ou destinadas a atrasar o processo. Os elementos de prova devem ser considerados ao justificar o relatório e a decisão."],
      ]}
      example="Um candidato informa que a declaração de tempo de serviço está arquivada em outro órgão federal. A resposta que exige dele uma segunda via em qualquer circunstância ignora o dever de obtenção previsto no art. 37."
      questions={[
        ["A Administração pode rejeitar, com fundamentação, uma perícia que apenas repetiria prova já suficiente.", true, "O art. 38, § 2º, admite recusar prova desnecessária mediante decisão fundamentada."],
        ["O dever de provar os fatos alegados libera o órgão de instruir o processo.", false, "Os arts. 29 e 36 mantêm as atribuições do órgão e o direito do interessado de propor provas."],
      ]}
    />
  );
}
