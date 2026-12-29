import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.comissoesParlamentaresDeInquerito;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 58, caput e § 3º"
      lead="Para criar uma comissão parlamentar de inquérito conjunta, basta somar as assinaturas de deputados e senadores?"
      sections={[
        ["Requerimento de um terço", "Câmara e Senado podem criar CPIs juntos ou separadamente. Na comissão conjunta, exige-se apoio de um terço dos membros de cada Casa. A soma geral pode esconder a falta de assinaturas em uma delas."],
        ["Objeto e duração", "A comissão apura fato determinado e tem prazo certo. A Constituição lhe confere poderes de investigação próprios das autoridades judiciais e outros previstos nos regimentos das Casas."],
        ["Depois da apuração", "Se for o caso, as conclusões seguem para o Ministério Público promover a responsabilização civil ou criminal dos infratores. A função da comissão é investigar."],
      ]}
      example="Uma proposta de CPI conjunta reúne metade dos deputados e um quarto dos senadores. O apoio excedente na Câmara não supre a falta de assinaturas no Senado."
      questions={[
        ["O pedido de CPI exige maioria absoluta dos membros da Casa.", false, "O art. 58, § 3º, fixa a fração de um terço."],
        ["A Constituição exige fato determinado e prazo certo para a CPI.", true, "O art. 58, § 3º, reúne as duas condições."],
      ]}
    />
  );
}
