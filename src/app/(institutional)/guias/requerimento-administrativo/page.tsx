import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.requerimentoAdministrativo;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 5º a 8º"
      lead="Três candidatos querem que um órgão corrija o mesmo erro em uma lista. Para saber se podem apresentar um só requerimento, compare tanto o resultado pedido quanto os motivos de cada um."
      sections={[
        ["Como o processo começa?", "O próprio órgão pode iniciar o processo por iniciativa oficial. Também pode agir a pedido de interessado. Neste segundo caso, a regra é apresentar um requerimento escrito, com exceção das situações que admitem solicitação oral."],
        ["O que precisa constar do pedido?", "Identifique o destinatário e o interessado ou representante. Informe o endereço para comunicações, diga o que pretende e apresente fatos e fundamentos. Confira a data e a assinatura. Se houver falha, o servidor deve orientar a correção. É proibido recusar documentos sem motivação."],
        ["Um formulário ou um pedido coletivo?", "O art. 7º prevê modelos para pretensões equivalentes. Já o art. 8º permite reunir pedidos de várias pessoas se forem idênticos em conteúdo e fundamentos e não houver regra legal contrária. Usar formulários iguais não prova essa identidade."],
      ]}
      example="Dois servidores pedem a mesma vantagem. Um invoca tempo de serviço e outro aponta uma qualificação profissional. O resultado pretendido coincide, mas os fundamentos diferem. Falta um requisito do art. 8º para o requerimento único."
      questions={[
        ["Todo processo administrativo federal começa por provocação de um particular.", false, "O art. 5º também permite que a Administração inicie o processo de ofício."],
        ["O servidor deve orientar o interessado sobre como suprir falhas na documentação recebida.", true, "O parágrafo único do art. 6º prevê essa orientação e veda a recusa sem justificativa."],
      ]}
    />
  );
}
