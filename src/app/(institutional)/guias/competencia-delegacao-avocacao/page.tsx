import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.competenciaDelegacaoAvocacao;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 11 a 17"
      lead="Um dirigente pode transferir parte de suas atribuições a outro órgão sem relação de chefia? A resposta muda quando, em vez de delegar, a autoridade pretende assumir uma atribuição alheia."
      sections={[
        ["Quem pode delegar?", "A competência é irrenunciável. Se a lei não impedir, o órgão ou seu titular pode delegar o exercício de parte dela a outro órgão ou titular, mesmo sem subordinação hierárquica. A medida pode atender, por exemplo, a razões técnicas ou territoriais."],
        ["Quais matérias ficam de fora?", "O art. 13 impede delegar a edição de atos normativos, o julgamento de recursos administrativos e matérias reservadas à competência exclusiva. A delegação e sua revogação exigem publicação oficial. A decisão deve mencionar a delegação e é atribuída a quem decidiu como delegado."],
        ["O que muda na avocação?", "Na avocação, o superior assume temporariamente uma competência atribuída a órgão inferior na hierarquia. A situação deve ser excepcional e os motivos relevantes precisam ser justificados. A autoridade não pode converter essa exceção em transferência definitiva."],
      ]}
      example="Uma diretoria pretende delegar a uma unidade regional o julgamento de recursos por causa do volume de processos. A justificativa administrativa não resolve o problema. A matéria integra a lista de proibições do art. 13."
      questions={[
        ["O ato de delegação pode ser revogado a qualquer tempo pela autoridade que delegou.", true, "É o que determina o art. 14, § 2º. O caput exige publicação da revogação no meio oficial."],
        ["A ausência de hierarquia admitida na delegação também se aplica à avocação.", false, "O art. 15 restringe a avocação temporária à competência de órgão hierarquicamente inferior."],
      ]}
    />
  );
}
