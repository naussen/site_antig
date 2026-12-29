import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.acts;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 1º, 50, VIII, e 53 a 55"
      lead="Um órgão federal quer desfazer uma decisão. A primeira pergunta é o que motivou a mudança. Houve ilegalidade ou a Administração reconsiderou a conveniência de manter um ato válido?"
      sections={[
        ["Quando a Administração deve anular?", "Na esfera federal, a regra do art. 53 é que a Administração deve anular o próprio ato ilegal. Antes de responder à questão, procure no enunciado elementos sobre o prazo para anular e sobre a possibilidade de corrigir o defeito."],
        ["Quando cabe revogação?", "A Administração pode rever uma escolha discricionária válida por razões de conveniência ou oportunidade, preservando os direitos adquiridos. Tanto a revogação quanto a anulação exigem motivação. A decisão precisa apontar os fatos e a base jurídica que a sustentam."],
        ["Como contar os cinco anos?", "Se o ato produziu efeitos favoráveis a quem o recebeu, em regra a Administração tem cinco anos para anulá-lo, contados da prática do ato. A má-fé comprovada afasta essa regra. Para efeitos patrimoniais contínuos, a contagem parte do primeiro pagamento. Uma medida da autoridade que conteste a validade do ato já conta como exercício do direito de anular."],
        ["Quando o defeito admite convalidação?", "Convalidar é corrigir o vício para preservar o ato. O art. 55 admite essa solução se o defeito puder ser sanado e a decisão demonstrar que a correção não lesa o interesse público nem prejudica terceiros. A simples existência de um erro não basta para concluir que ele pode ser corrigido."],
      ]}
      example="Um ato favorável foi praticado em março e gerou pagamentos mensais a partir de junho. Se a questão tratar da decadência e não houver má-fé comprovada, procure a data do primeiro pagamento, em junho. A cada nova parcela o prazo não recomeça."
      questions={[
        ["A Administração federal pode revogar um ato válido por razões de oportunidade, respeitados os direitos adquiridos.", true, "O art. 53 admite a revogação nessa hipótese. A revisão da escolha administrativa se distingue do controle da legalidade."],
        ["Um defeito sanável permite convalidar o ato mesmo quando a correção causa prejuízo a terceiros.", false, "O art. 55 exige que a decisão afaste tanto o prejuízo a terceiros quanto a lesão ao interesse público."],
      ]}
    />
  );
}
