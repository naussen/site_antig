import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.domicilioTributario;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, art. 127"
      lead="Se o contribuinte não escolhe um domicílio tributário, qual endereço deve ser considerado?"
      sections={[
        ["Pessoa natural", "Na falta de escolha conforme a legislação aplicável, considere a residência habitual. Se for incerta ou desconhecida, procure o centro habitual das atividades da pessoa."],
        ["Pessoas jurídicas", "Para pessoa jurídica de direito privado ou firma individual, vale a sede ou, quanto aos fatos que geram a obrigação, o respectivo estabelecimento. Para pessoa jurídica de direito público, vale qualquer repartição sua no território da entidade tributante."],
        ["Regra subsidiária e recusa", "Se nenhuma dessas regras servir, vale o local dos bens ou dos atos ou fatos que originaram a obrigação. Essa solução também se aplica quando a autoridade recusa a escolha por dificultar ou impossibilitar a arrecadação ou a fiscalização."],
      ]}
      example="Uma profissional sem domicílio eleito tem residência incerta, mas exerce habitualmente sua atividade em Recife. Pelo art. 127, considera-se Recife seu domicílio tributário."
      questions={[
        ["A autoridade pode recusar o domicílio escolhido se ele dificultar a fiscalização.", true, "O art. 127, § 2º, admite a recusa mesmo que a dificuldade não chegue a impedir a fiscalização."],
        ["Sem eleição, a pessoa natural sempre tem por domicílio o local de trabalho.", false, "O art. 127, I, dá prioridade à residência habitual."],
      ]}
    />
  );
}
