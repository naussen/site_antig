import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.taxes;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 150, I a IV e § 1º, e art. 153, III e IV"
      lead="Uma lei publicada em dezembro aumenta um imposto. A cobrança pode começar em janeiro? Para resolver a questão, identifique o imposto e confira separadamente a mudança de exercício financeiro e a passagem de 90 dias."
      sections={[
        ["Legalidade, isonomia e vedação ao confisco", "Em regra, a instituição ou o aumento de tributo exige lei. A isonomia impede que contribuintes em situação equivalente recebam tratamento desigual, inclusive por causa da profissão. A Constituição também veda o uso de tributo com efeito confiscatório. Essas limitações aparecem nos incisos I, II e IV do art. 150."],
        ["Irretroatividade", "Compare a data do fato gerador com o início da vigência da lei. A lei nova que institui ou aumenta o tributo não alcança fatos geradores anteriores à vigência. Para resolver esse ponto, a data em que o contribuinte recebe a cobrança é insuficiente."],
        ["Anterioridade anual e noventena", "A regra anual impede a cobrança no exercício financeiro da publicação da lei que criou ou aumentou o tributo. A noventena exige que transcorram 90 dias da publicação. Quando as duas regras se aplicam, é preciso respeitar ambas. Mesmo em janeiro, o prazo de 90 dias pode ainda estar em curso."],
        ["Como distinguir IR e IPI?", "O imposto de renda (IR) observa a anterioridade anual e está dispensado da noventena. O imposto sobre produtos industrializados (IPI) segue a noventena e está dispensado da anterioridade anual. O § 1º do art. 150 contém outras exceções. Consulte a lista antes de generalizar a regra para outro tributo."],
      ]}
      example="Considere uma lei publicada em 20 de dezembro que aumenta o IPI. Em 1º de janeiro do ano seguinte, ainda não transcorreram 90 dias. A mudança de ano, sozinha, não permite cobrar o aumento. Se o imposto fosse o IR, a espera de 90 dias não seria exigida."
      questions={[
        ["Para cobrar aumento do imposto de renda, a União deve observar tanto a anterioridade anual quanto a noventena.", false, "O art. 150, § 1º, exclui o imposto previsto no art. 153, III, da regra de 90 dias. A anterioridade anual continua aplicável."],
        ["O aumento do IPI pode ser cobrado no mesmo exercício da publicação da lei se já tiver transcorrido a noventena e os demais requisitos estiverem atendidos.", true, "O art. 150, § 1º, excepciona o IPI da anterioridade anual. O prazo de 90 dias continua valendo para esse imposto."],
      ]}
    />
  );
}
