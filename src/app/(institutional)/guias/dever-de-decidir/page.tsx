import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.deverDeDecidir;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 48 a 50"
      lead="Um requerimento está há dois meses na repartição. Essa informação, isoladamente, permite concluir que venceu o prazo do art. 49? Falta saber quando terminou a instrução."
      sections={[
        ["Quais pedidos exigem resposta?", "A Administração deve decidir de maneira expressa os processos e as solicitações ou reclamações que estejam dentro de sua competência. A decisão resolve a questão submetida ao órgão. A motivação explica as razões que sustentam essa escolha."],
        ["De quando correm os 30 dias?", "A conclusão da instrução, etapa de coleta e análise dos elementos necessários, inicia o prazo de até 30 dias para decidir. A prorrogação por igual período exige motivação expressa. O simples protocolo do pedido não marca o início desse prazo específico."],
        ["É preciso reescrever um parecer?", "Atos que negam direitos, impõem sanções ou decidem recursos estão entre os que exigem indicação dos fatos e fundamentos jurídicos. A autoridade pode adotar expressamente as razões de um parecer anterior. Nesse caso, o parecer integra o ato e a fundamentação deve ser clara e coerente com a decisão."],
      ]}
      example="Um órgão recebe o pedido em maio e conclui a instrução em julho. Para aplicar o art. 49, parta da conclusão em julho. Para avaliar se houve demora na instrução, seria preciso examinar essa etapa separadamente."
      questions={[
        ["A prorrogação do prazo para decidir ocorre automaticamente ao fim dos primeiros 30 dias.", false, "O art. 49 exige que a prorrogação por igual período seja expressamente motivada."],
        ["A motivação pode incorporar os fundamentos de uma decisão anterior mediante declaração de concordância.", true, "O art. 50, § 1º, permite essa forma de fundamentação e torna a decisão referida parte do novo ato."],
      ]}
    />
  );
}
