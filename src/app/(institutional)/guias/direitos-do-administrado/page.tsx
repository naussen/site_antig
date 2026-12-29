import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.direitosDoAdministrado;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
      reference="Lei 9.784/1999, arts. 3º e 4º"
      lead="Imagine que você pediu a revisão de uma decisão federal e recebeu a orientação de voltar com advogado para consultar o processo. Antes de aceitar a exigência, procure a regra legal que a justificaria."
      sections={[
        ["Quem pode consultar os autos?", "O interessado pode acompanhar a tramitação, examinar os autos, obter cópias dos documentos e conhecer as decisões. O art. 3º trata do vínculo com aquele processo. A simples curiosidade de um terceiro não lhe dá a condição de interessado."],
        ["Em que momento apresentar documentos?", "É possível juntar documentos e apresentar alegações antes da decisão. O órgão competente precisa examiná-los. Considerar um argumento é diferente de concordar com ele ou de atender automaticamente ao pedido."],
        ["Quando o advogado é obrigatório?", "A assistência por advogado é uma escolha do administrado, exceto se a lei exigir representação. Mesmo quem atua por conta própria deve relatar os fatos com veracidade, agir de boa-fé e colaborar com os esclarecimentos solicitados."],
      ]}
      example="Ao revisar um cadastro, Ana percebe que o órgão registrou duas vezes um pagamento. Embora a duplicidade a favoreça, seu dever de informar os fatos com verdade permanece. Ela pode apresentar o comprovante e acompanhar a decisão."
      questions={[
        ["O órgão pode ignorar documentos entregues antes da decisão porque o interessado não contratou advogado, mesmo sem exigência legal de representação.", false, "O art. 3º, III e IV, assegura a consideração dos documentos e admite a atuação sem advogado nessa situação."],
        ["O administrado tem o dever de evitar condutas temerárias no processo.", true, "O art. 4º, III, inclui essa cautela entre os deveres de quem se relaciona com a Administração."],
      ]}
    />
  );
}
