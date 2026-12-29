import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.lancamentoTributario;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
      reference="Código Tributário Nacional, arts. 142, 147, 149 e 150"
      lead="Apenas informar dados ao Fisco tem o mesmo significado que antecipar o pagamento sem exame prévio?"
      sections={[
        ["O papel da autoridade", "Pelo lançamento, a autoridade administrativa constitui o crédito tributário. Ela verifica o fato gerador, determina a matéria tributável, calcula o montante, identifica o sujeito passivo e, se for o caso, propõe a penalidade cabível."],
        ["Declaração e lançamento de ofício", "Na modalidade por declaração, o sujeito passivo ou terceiro fornece informações de fato indispensáveis ao lançamento. De ofício, a autoridade efetua ou revê o lançamento nas hipóteses legais, como a falta de declaração devida no prazo."],
        ["Homologação", "A legislação atribui ao sujeito passivo o dever de antecipar o pagamento sem exame prévio da autoridade. Na homologação expressa, a autoridade toma conhecimento da atividade do obrigado e a confirma."],
      ]}
      example="O enunciado informa que uma empresa calculou e antecipou o tributo por determinação legal, sem aguardar a análise fiscal. Mesmo que tenha enviado informações, a antecipação exigida indica lançamento por homologação."
      questions={[
        ["A autoridade pode escolher livremente se realizará o lançamento devido.", false, "O art. 142 estabelece que a atividade é vinculada e obrigatória."],
        ["Na modalidade por declaração, um terceiro pode fornecer os dados de fato indispensáveis.", true, "O art. 147 admite essa participação na forma da legislação tributária."],
      ]}
    />
  );
}
