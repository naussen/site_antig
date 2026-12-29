import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.intimacaoAdministrativa;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 26 a 28"
      lead="O interessado recebeu uma convocação e faltou. O órgão pode tratar a ausência como admissão dos fatos? Para responder, separe a validade da comunicação dos efeitos do não comparecimento."
      sections={[
        ["Para que serve a intimação?", "Ela comunica uma decisão ou chama o interessado para uma diligência. A convocação deve identificar a pessoa e o órgão, explicar a finalidade, informar local e horário e esclarecer se é possível enviar representante. Também deve indicar os fatos e fundamentos legais pertinentes."],
        ["Qual é a antecedência mínima?", "Entre a intimação e o comparecimento devem ser respeitados pelo menos três dias úteis. A ciência pode ocorrer nos próprios autos, por correspondência com aviso de recebimento ou por outro meio que assegure a certeza da ciência. Para interessados desconhecidos, indeterminados ou sem domicílio definido, cabe publicação oficial."],
        ["O processo pode continuar?", "Sim. A falta não torna verdadeiros os fatos alegados nem significa abandono de direitos. A ampla defesa continua assegurada. Na situação inversa, se houve falha na intimação e a pessoa compareceu, o comparecimento supre a falta ou irregularidade da comunicação."],
      ]}
      example="Uma convocação por carta menciona a data da diligência, mas omite seu objetivo. O destinatário comparece. A finalidade era uma informação obrigatória, porém a questão também deve levar em conta que ele efetivamente compareceu."
      questions={[
        ["A antecedência mínima para comparecimento é de três dias corridos.", false, "O art. 26, § 2º, determina que se contem dias úteis para essa antecedência."],
        ["O processo pode prosseguir com garantia de ampla defesa mesmo que o interessado falte.", true, "O art. 27 preserva o direito de defesa e afasta a presunção de que o interessado reconheceu os fatos."],
      ]}
    />
  );
}
