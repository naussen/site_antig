import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.direitosPoliticosVoto;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 14, caput e §§ 1º e 2º"
      lead="Quem pode escolher se vai votar e quem sequer pode se alistar como eleitor?"
      sections={[
        ["Como se exerce a soberania popular", "O art. 14 prevê sufrágio universal e voto direto, secreto e de igual valor para todos. Também prevê plebiscito, referendo e iniciativa popular, nos termos da lei."],
        ["Quando há escolha", "A regra é a obrigatoriedade do alistamento e do voto para maiores de dezoito anos. Ambos são facultativos para pessoas analfabetas, maiores de setenta anos e jovens a partir dos dezesseis e antes dos dezoito."],
        ["Quem não pode se alistar", "O § 2º impede o alistamento de estrangeiros e dos conscritos durante o serviço militar obrigatório. O limite temporal é importante para identificar a segunda hipótese."],
      ]}
      example="Aos 17 anos, Clara decidiu se alistar. A inscrição não torna seu voto obrigatório enquanto ela permanecer nessa faixa etária."
      questions={[
        ["Para uma pessoa analfabeta de 35 anos, o alistamento e o voto são facultativos.", true, "O art. 14, § 1º, II, a, prevê essa faculdade para pessoas analfabetas."],
        ["Durante o serviço militar obrigatório, o conscrito pode optar por se alistar como eleitor.", false, "O art. 14, § 2º, impede o alistamento nessa situação."],
      ]}
    />
  );
}
