import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.remediosConstitucionais;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 5º, LXVIII a LXXII e LXXVII"
      lead="Antes de escolher a ação, identifique o obstáculo concreto ao exercício do direito."
      sections={[
        ["Liberdade de locomoção", "O habeas corpus protege quem sofre ou está ameaçado de sofrer coação ou violência ilegal ou abusiva em sua liberdade de ir e vir. A ameaça já pode justificar a medida."],
        ["Dados sobre o próprio impetrante", "O habeas data permite conhecer informações pessoais em registros governamentais ou de caráter público. Também permite retificar dados quando não se prefira procedimento sigiloso judicial ou administrativo. Tanto essa ação quanto o habeas corpus são gratuitos."],
        ["Segurança e injunção", "O mandado de segurança protege direito líquido e certo fora do alcance dos dois instrumentos anteriores contra ilegalidade ou abuso de autoridade pública ou agente no exercício de atribuições públicas. O mandado de injunção trata da falta de norma regulamentadora que inviabiliza direitos e liberdades constitucionais ou prerrogativas de nacionalidade, soberania e cidadania."],
      ]}
      example="Um órgão nega a Ana acesso aos dados sobre ela mantidos em seu cadastro. Como Ana quer conhecer as próprias informações, o instrumento específico é o habeas data."
      questions={[
        ["O habeas data é o instrumento específico para proteger a locomoção.", false, "O art. 5º, LXVIII, reserva essa finalidade ao habeas corpus."],
        ["As ações de habeas corpus e habeas data são gratuitas.", true, "A gratuidade de ambas está expressa no art. 5º, LXXVII."],
      ]}
    />
  );
}
