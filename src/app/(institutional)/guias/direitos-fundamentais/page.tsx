import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.rights;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 5º, incisos XVI a XX"
      lead="Uma manifestação em praça pública precisa de autorização? E uma associação de moradores pode ser dissolvida por decisão administrativa? Os incisos XVI a XX do art. 5º distinguem o que depende de aviso, o que é livre e o que exige decisão judicial."
      sections={[
        ["Reunião em local aberto ao público", "A Constituição dispensa autorização para uma reunião pacífica e sem armas. Exige aviso prévio à autoridade competente e protege a reunião que já havia sido convocada para aquele local. O novo encontro não pode inviabilizar o anterior."],
        ["Avisar é pedir permissão?", "O aviso comunica a realização do encontro. Um pedido de autorização colocaria a reunião na dependência de uma resposta favorável da autoridade. É essa troca de palavras que torna incorreto um enunciado que exija licença prévia."],
        ["Liberdade de associação", "A Constituição protege a associação para fins lícitos e proíbe organizações associativas de caráter paramilitar. A criação de associações dispensa autorização e o Estado não pode interferir no funcionamento delas. Cada pessoa decide se quer se associar e se deseja continuar associada."],
        ["Suspensão de atividades e dissolução compulsória", "As duas medidas precisam de decisão judicial. Para dissolver compulsoriamente a associação, a Constituição ainda exige trânsito em julgado, quando já não cabe recurso. Para suspender as atividades, o inciso XIX não exige trânsito em julgado."],
      ]}
      example="Uma questão afirma que um juiz só pode suspender as atividades de uma associação depois do trânsito em julgado. Separe os dois verbos do inciso XIX. A exigência adicional acompanha a dissolução compulsória. Ao aplicá-la também à suspensão, a questão fica errada."
      questions={[
        ["Quem promove reunião pacífica e sem armas em praça pública deve obter autorização prévia da autoridade competente.", false, "O inciso XVI exige aviso prévio e dispensa autorização. Também é preciso preservar outra reunião já convocada para o mesmo local."],
        ["O direito de associação inclui a liberdade de deixar uma associação à qual a pessoa aderiu voluntariamente.", true, "O inciso XX protege tanto a decisão de ingressar quanto a de permanecer. A adesão inicial não obriga o indivíduo a continuar associado."],
      ]}
    />
  );
}
