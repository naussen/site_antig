import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.competenciaTributaria;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 6º a 8º"
      lead="Se um banco recebe o pagamento de um imposto, ele passa a ter competência tributária?"
      sections={[
        ["Quem pode legislar", "A Constituição distribui a competência para instituir tributos. O ente competente pode legislar dentro dos limites constitucionais e das regras gerais aplicáveis. Repartir a arrecadação não transfere esse poder."],
        ["Quais funções podem ser atribuídas", "A competência legislativa é indelegável. Uma pessoa jurídica de direito público pode atribuir a outra funções administrativas, como arrecadar ou fiscalizar tributos. A atribuição pode ser revogada unilateralmente."],
        ["E se o ente ficar inativo?", "A falta de exercício da competência não autoriza outro ente a ocupar seu lugar. Antes de resolver a questão, identifique se o enunciado trata de criar o tributo ou apenas de executar uma tarefa."],
      ]}
      example="Quando o banco privado recebe uma guia paga pelo contribuinte, executa um encargo de arrecadação. Essa operação não lhe dá poder para instituir o imposto."
      questions={[
        ["O simples recebimento de tributos por uma instituição privada configura delegação de competência tributária.", false, "O art. 7º, § 3º, exclui o encargo de arrecadar dessa classificação."],
        ["A falta de exercício da competência não a transfere a outro ente.", true, "O art. 8º preserva a atribuição constitucional."],
      ]}
    />
  );
}
