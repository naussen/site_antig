import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.direitoDePeticao;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 5º, XXXIII a XXXV"
      lead="Para denunciar um abuso e para comprovar uma situação pessoal, você pode precisar de instrumentos diferentes."
      sections={[
        ["Petição aos Poderes Públicos", "Qualquer pessoa pode defender direitos ou apontar ilegalidade ou abuso de poder por meio de petição. O exercício desse direito independe do pagamento de taxas."],
        ["Certidão em repartição pública", "A mesma dispensa vale para obter certidões destinadas à defesa de direitos ou ao esclarecimento de situações de interesse pessoal. Observe a finalidade indicada no enunciado."],
        ["Informação e acesso à Justiça", "O inciso XXXIII alcança informações de interesse particular, coletivo ou geral, com ressalva de sigilo imprescindível à segurança da sociedade e do Estado. O inciso XXXV protege o acesso ao Judiciário diante de lesão ou ameaça a direito."],
      ]}
      example="Uma servidora precisa comprovar o tempo de serviço para defender um direito. Ela pede uma certidão à repartição. Se também quiser apontar um abuso da chefia, poderá exercer o direito de petição."
      questions={[
        ["A petição contra abuso de poder independe do pagamento de taxas.", true, "A garantia consta do art. 5º, XXXIV, a."],
        ["A Constituição só protege o acesso à Justiça depois de consumada a lesão.", false, "O art. 5º, XXXV, abrange também a ameaça a direito."],
      ]}
    />
  );
}
