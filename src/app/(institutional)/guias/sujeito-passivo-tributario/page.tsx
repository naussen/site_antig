import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.sujeitoPassivoTributario;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 121 a 123 e 126"
      lead="Um contrato particular consegue trocar o devedor de um imposto perante a Fazenda Pública?"
      sections={[
        ["Contribuinte ou responsável", "O sujeito passivo da obrigação principal deve pagar tributo ou penalidade pecuniária. O contribuinte tem relação pessoal e direta com o fato gerador. Para o responsável, que não é contribuinte naquela situação, a obrigação vem de previsão legal expressa."],
        ["O alcance dos contratos", "Salvo disposição legal em contrário, um acordo privado sobre quem arca com o tributo não modifica perante a Fazenda a definição legal do sujeito passivo."],
        ["Capacidade tributária passiva", "A capacidade civil da pessoa natural não determina sua capacidade tributária passiva. Para a pessoa jurídica, a falta de constituição regular também não impede essa capacidade se houver unidade econômica ou profissional."],
      ]}
      example="Duas empresas acertam que a compradora suportará o custo de um imposto devido pela vendedora. Sem previsão legal que permita a mudança, o acordo não substitui a devedora perante o Fisco."
      questions={[
        ["A capacidade tributária passiva da pessoa natural independe de sua capacidade civil.", true, "O art. 126, I, separa as duas capacidades."],
        ["Um contrato privado sempre prevalece sobre a definição legal do sujeito passivo perante a Fazenda.", false, "O art. 123 impede essa alteração por simples acordo, salvo disposição de lei em contrário."],
      ]}
    />
  );
}
