import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.fundamentosDaRepublica;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, arts. 1º a 3º"
      lead="A cidadania e a redução das desigualdades aparecem logo no início da Constituição. Qual delas é um fundamento da República?"
      sections={[
        ["Os cinco fundamentos", "O art. 1º enumera soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Trabalho e livre iniciativa dividem o mesmo inciso."],
        ["Quem exerce o poder", "O povo é o titular do poder e pode exercê-lo diretamente ou por representantes eleitos, nos termos da Constituição. O art. 2º identifica Legislativo, Executivo e Judiciário como Poderes da União independentes e harmônicos entre si."],
        ["Os objetivos fundamentais", "O art. 3º aponta tarefas para o Estado. Entre elas estão construir uma sociedade livre, justa e solidária, garantir o desenvolvimento nacional, erradicar a pobreza e a marginalização, reduzir desigualdades sociais e regionais e promover o bem de todos sem discriminação."],
      ]}
      example="Uma questão troca cidadania por desenvolvimento nacional na lista de fundamentos. Para detectar a troca, procure o verbo do art. 3º. Garantir o desenvolvimento é uma tarefa constitucional."
      questions={[
        ["O pluralismo político integra os fundamentos da República.", true, "O art. 1º, V, inclui expressamente o pluralismo político."],
        ["Reduzir as desigualdades regionais é um dos fundamentos do art. 1º.", false, "O art. 3º, III, classifica essa redução como objetivo fundamental."],
      ]}
    />
  );
}
