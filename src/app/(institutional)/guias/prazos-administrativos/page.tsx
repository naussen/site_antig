import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.prazosAdministrativos;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 23, 24, 66 e 67"
      lead="A repartição fecha no sábado. Isso exclui o sábado da contagem de qualquer prazo administrativo? A regra muda conforme ele apareça no meio do prazo ou no vencimento."
      sections={[
        ["Como contar os dias?", "Parta da ciência oficial. Exclua o dia inicial e inclua o dia final. Os prazos em dias correm continuamente, salvo regra específica. Se o último dia não tiver expediente ou houver encerramento antecipado, o vencimento passa ao primeiro dia útil seguinte."],
        ["E os prazos em meses ou anos?", "Conte de uma data à correspondente no mês de vencimento. Quando esse mês não tiver dia equivalente, use o último dia dele. Um prazo de um mês não pode ser automaticamente substituído por um período fixo de 30 dias."],
        ["Quando usar o prazo de cinco dias?", "Na falta de disposição específica e ressalvada força maior, o art. 24 dá cinco dias aos participantes e à Administração para praticar os atos. Com justificativa comprovada, o prazo pode chegar ao dobro. O art. 67 admite suspensão por força maior devidamente comprovada."],
      ]}
      example="A ciência ocorre numa quarta-feira e o prazo é de cinco dias contínuos. Quinta é o primeiro dia, sexta o segundo, sábado o terceiro, domingo o quarto e segunda o quinto. Com expediente normal, vence na segunda."
      questions={[
        ["Como os atos são praticados em dias úteis, os prazos em dias também contam apenas dias úteis.", false, "O art. 23 disciplina a prática dos atos. O art. 66, § 2º, estabelece a contagem contínua dos prazos em dias."],
        ["Se o expediente terminar antes da hora normal no vencimento, o prazo passa ao primeiro dia útil seguinte.", true, "O art. 66, § 1º, prevê a prorrogação tanto para falta de expediente quanto para encerramento antecipado."],
      ]}
    />
  );
}
