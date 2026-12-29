import { OpenGuide } from "@/components/landing/open-guide";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

const guide = OPEN_GUIDES.emendaConstitucional;
export const metadata = createPublicPageMetadata(guide);

export default function GuidePage() {
  return (
    <OpenGuide
      guide={guide}
      source="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
      reference="Constituição Federal, art. 60"
      lead="Um terço dos deputados pode apresentar uma proposta de emenda. Quantos votos são necessários para aprová-la?"
      sections={[
        ["Quem pode propor", "A iniciativa cabe a pelo menos um terço dos deputados ou dos senadores, ao presidente da República ou a mais da metade das Assembleias Legislativas das unidades da Federação. Na última hipótese, cada assembleia se manifesta pela maioria relativa de seus membros."],
        ["Votação e promulgação", "Cada Casa discute e vota a proposta em dois turnos. Em cada votação, são necessários três quintos dos respectivos membros. As Mesas da Câmara e do Senado promulgam a emenda."],
        ["Limites à reforma", "Durante intervenção federal, estado de defesa ou estado de sítio, a Constituição não pode ser emendada. Nem se admite deliberar sobre proposta tendente a abolir a federação, o voto direto, secreto, universal e periódico, a separação dos Poderes ou direitos e garantias individuais."],
      ]}
      example="Uma PEC obtém três quintos no primeiro turno e apenas metade dos votos dos membros no segundo. A aprovação inicial não compensa o resultado insuficiente."
      questions={[
        ["O presidente da República pode apresentar PEC.", true, "O art. 60, II, atribui a ele a iniciativa."],
        ["A matéria de PEC rejeitada pode voltar em nova proposta na mesma sessão legislativa.", false, "O art. 60, § 5º, veda a reapresentação nessa sessão, inclusive se a proposta ficou prejudicada."],
      ]}
    />
  );
}
