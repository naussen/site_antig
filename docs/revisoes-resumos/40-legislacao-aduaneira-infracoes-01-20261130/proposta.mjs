import fs from 'node:fs';
import assert from 'node:assert/strict';
import { getMermaidSecurityIssue } from '../../../src/lib/mermaid/security.mjs';

const root = 'C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-7/40-legislacao-aduaneira/infracoes-01-20261130';
const original = JSON.parse(fs.readFileSync(`${root}/original.json`, 'utf8'));
const proposed = structuredClone(original);

proposed.content_markdown = `### Infração aduaneira e legalidade

Infração aduaneira é a ação ou omissão, voluntária ou involuntária, que viole norma do Regulamento Aduaneiro ou ato normativo que o complemente (Decreto-Lei nº 37/1966, art. 94). A definição regulamentar não dispensa a reserva legal: somente lei pode estabelecer infrações e cominar penalidades aduaneiras; o regulamento não pode criar obrigação, infração ou pena sem previsão legal (art. 94, §§ 1º e 2º).

Não se deve transpor automaticamente para toda infração administrativa os incisos XXXIX e XL do art. 5º da Constituição, que tratam de crimes e penas. Para infrações tributárias, o CTN dispõe que, salvo previsão legal em contrário, a responsabilidade independe da intenção do agente e da efetividade, natureza ou extensão dos efeitos do ato (art. 136). A lei pode, portanto, prever elementos subjetivos. A lei tributária que deixa de definir ato como infração ou comina penalidade menos severa aplica-se retroativamente aos casos não definitivamente julgados, nos limites do art. 106, II, do CTN; em dúvida sobre capitulação, circunstâncias materiais, autoria ou punibilidade, interpreta-se a norma sancionadora mais favoravelmente ao acusado (art. 112). A observância de norma complementar produz os efeitos do art. 100, parágrafo único, do CTN.

### Espécies de penalidades e aplicação

As infrações aduaneiras podem sujeitar o responsável, separada ou cumulativamente conforme a lei, a perdimento de veículo, mercadoria ou moeda, multa e sanção administrativa (Decreto nº 6.759/2009 — Regulamento Aduaneiro, arts. 675 e 679). A cumulação não é automática: depende das hipóteses legais. Se houver várias infrações da mesma pessoa, aplicam-se cumulativamente as penas cabíveis; cada responsável responde pela infração que praticou (arts. 679–680).

**Perdimento de mercadoria ou veículo.** Rito fiscal próprio; decisão do Ministro da Fazenda ou autoridade com competência delegada (RA, arts. 688–689 e 774, §§ 6º–7º).

**Perdimento de moeda.** Aplicação pela Receita Federal; processo próprio e decisão sem recurso administrativo (RA, arts. 700 e 777–779).

**Multa e crédito tributário.** Proposta por Auditor-Fiscal; processo fiscal e julgamento conforme a lei e o Decreto nº 70.235/1972 (RA, arts. 676–678 e 768).

**Sanção administrativa a interveniente.** Processo próprio; competência varia entre advertência/suspensão e cancelamento/cassação (RA, arts. 735 e 782–783).

O Auditor-Fiscal da Receita Federal propõe a penalidade; a autoridade julgadora determina a pena e fixa sua quantidade dentro dos limites legais (RA, arts. 676–678). Isso não significa que o Ministro da Fazenda julgue toda multa ou sanção administrativa: cada procedimento tem rito e autoridade próprios. Para multa em faixa variável, parte-se do mínimo e a majoração exige circunstância legalmente qualificada, como artifício doloso, agravamento das consequências ou retardamento do conhecimento da infração (art. 678).

### Perdimento de mercadoria

O perdimento de mercadoria exige enquadramento em hipótese legal. O art. 689 do RA inclui, entre outras: mercadoria carregada, descarregada ou em operação sem ordem, despacho, licença ou formalidade essencial; sobressalentes/provisões a bordo em desacordo com as necessidades do serviço; mercadoria oculta a bordo ou na zona primária, ou sem manifesto; produto nacional/nacionalizado de grande quantidade ou vultoso valor em ZVA destinado à exportação clandestina; uso de documento falso ou adulterado no embarque/desembaraço; característica essencial falsificada que impeça ou dificulte identificação; mercadoria estrangeira desembaraçada com tributo parcialmente pago por artifício doloso; ocultação de sujeito passivo, vendedor, comprador ou responsável mediante fraude/simulação/interposição; fracionamento de remessas para iludir tributos ou controles; desvio de rota no trânsito; fundo falso ou outra ocultação; mercadoria atentatória à moral, saúde ou ordem pública; importação sem licença quando sua emissão esteja vedada ou suspensa; abandono nos casos do art. 642; e ocultação dolosa da importação/exportação ao controle aduaneiro (incisos I–XXII).

O rol legal contém hipóteses específicas e não autoriza concluir que qualquer irregularidade documental ou desvio, isoladamente, gere perdimento. Se a mercadoria não puder ser localizada, tiver sido consumida ou revendida, o art. 689, § 1º, prevê multa equivalente ao valor aduaneiro na importação ou ao preço da nota fiscal/documento equivalente na exportação, observado o rito do Decreto nº 70.235/1972. A multa não impede apreensão se a importação for vedada ou a circulação proibida (art. 689, § 2º).

Para cigarros nacionais destinados à exportação encontrados no País, o art. 693 equipara-os, para o perdimento, a produtos estrangeiros introduzidos clandestinamente. A hipótese especial do art. 694 converte perdimento em multa quando presentes seus requisitos; não se deve generalizar essa conversão para outras mercadorias.

### Perdimento de veículo e multa ao transportador

O art. 688 prevê perdimento, entre outras hipóteses, para veículo em situação ilegal quanto à habilitação para transporte internacional; operação de descarga de mercadoria estrangeira ou carga de mercadoria nacional/nacionalizada fora de local habilitado; aproximação/transbordo irregular na zona primária; embarcação sem nome de registro visível; veículo que transporte mercadoria sujeita a perdimento se pertencente ao responsável pela infração; desvio injustificado da rota legal por veículo terrestre no trânsito de mercadoria estrangeira; e abandono pelo prazo do art. 648 (incisos I–VII). Nas hipóteses dos incisos II, III e VI, também há perdimento da mercadoria (§ 1º). Para o inciso V, deve ser demonstrada em procedimento regular a responsabilidade do proprietário (§ 2º). A não chegada ao destino configura desvio e extravio; a unidade de destino comunica o fato à autoridade policial (§§ 3º–4º).

Jurisprudência: no REsp 550.552/PR (STJ, 1ª Turma, rel. Min. Luiz Fux, julgado em 11/05/2004, DJ 31/05/2004), a Corte afastou o perdimento de ônibus quando o valor das mercadorias (quatro mil reais, à época) era flagrantemente desproporcional ao veículo. A proporcionalidade é juízo dependente das circunstâncias e não elimina a exigência de responsabilidade do proprietário nem torna automático o afastamento do perdimento.

O art. 731 prevê multa de quinze mil reais ao transportador que leve mercadoria sujeita a perdimento sem identificação do proprietário/possuidor ou quando as características/quantidade evidenciem essa sujeição; a multa sobe para trinta mil reais em reincidência com o mesmo veículo ou modificação do veículo para transporte/ocultação. Há limites próprios para viagem doméstica, e a multa não se aplica ao caso em que o veículo esteja sujeito ao perdimento do art. 688, V (art. 731, §§ 1º–3º). Não confundir essa multa com perdimento do veículo.

### Perdimento de moeda

O perdimento alcança moeda nacional ou estrangeira em espécie que ingresse ou saia do território aduaneiro no valor que exceder dez mil reais, ou equivalente em moeda estrangeira (Lei nº 9.069/1995, art. 65; RA, art. 700). Para esse fim, espécie significa papel-moeda; não inclui títulos de crédito, cheques ou cheques de viagem (§ 1º). Na zona secundária, exige-se que as circunstâncias evidenciem tentativa de ingresso/saída por meio não autorizado (§ 2º). Se a moeda não for portada por viajante, o perdimento alcança a totalidade (§ 3º); não se aplica quando o ingresso/saída estiver autorizado em lei específica (§ 4º). A aplicação cabe à Receita Federal (art. 777), mediante processo regulado pelos arts. 778–779.

### Ritos distintos

**Perdimento de mercadoria/veículo:** a peça inicial é auto de infração com termo de apreensão e, se cabível, termo de guarda fiscal. Após intimação pessoal ou por edital, o prazo de impugnação é de 20 dias; no edital, a intimação e a contagem iniciam-se 15 dias após a publicação. A revelia leva o processo à autoridade competente para decidir. Com impugnação, a autoridade preparadora remete para julgamento em 15 dias, prorrogáveis por diligência/perícia. A decisão é do Ministro da Fazenda em instância única, competência delegável (RA, art. 774, §§ 1º–7º). O rito tem exceções legais de procedimento simplificado.

**Multas/créditos tributários:** a exigência segue processo administrativo fiscal do Decreto nº 70.235/1972 (RA, art. 768), não se presume o rito de perdimento.

**Perdimento de moeda:** rege-se pelos arts. 777–779 do RA. A decisão é irrecorrível na esfera administrativa (art. 779, parágrafo único).

**Multa e retenção de veículo do art. 731:** em transporte rodoviário, o veículo é retido e auto de infração e termo de retenção são formalizados no mesmo processo. Cabe impugnação em 20 dias, com efeito apenas devolutivo, julgada em instância única pelo titular da unidade responsável; pago o valor ou acolhida a defesa, o veículo é devolvido. Sem pagamento, após 45 dias da ciência da aplicação da multa ou da decisão contrária, pode ser declarado abandonado e submetido ao rito do art. 774 (arts. 781 e 688, VII).

**Sanções administrativas:** auto de infração e termo de constatação instauram processo próprio. A falta de impugnação em 20 dias gera revelia; no edital, aplica-se a regra dos 15 dias. A autoridade preparadora envia a defesa a julgamento em 15 dias, prorrogáveis por diligências/perícia; da decisão cabe recurso em 30 dias à autoridade imediatamente superior, com efeito suspensivo e julgamento em instância final administrativa (arts. 782–783).

### Multas selecionadas

#### Controle de importações e licença (RA, arts. 706–708)

O art. 706 prevê multa de 30% do valor aduaneiro para importação sem licença ou embarque antes da emissão; 20% para embarque com licença vencida há mais de 20 até 40 dias; e 10% para atraso de até 20 dias. Embarque ocorrido mais de 40 dias após o vencimento é considerado importação sem licença (§ 1º). As multas têm mínimo de quinhentos reais; o teto de cinco mil reais vale apenas para embarque antes da emissão e para os percentuais de 10% e 20%, não para toda hipótese de 30% (§ 2º). Havendo infrações simultâneas, aplica-se somente a mais grave (§ 3º). Pagamento de tributos e outras penas podem ser exigidos cumulativamente; tolerâncias e exceções estão no § 5º. Para esse capítulo, a data de embarque é a emissão do conhecimento de carga (art. 708). O prazo de validade de cada licença decorre do documento e da disciplina aplicável: não há validade universal de 90 dias no art. 706.

#### Classificação, quantidade e informações (RA, art. 711)

A multa é de 1% do valor aduaneiro por classificação fiscal incorreta, quantificação incorreta na unidade estatística ou omissão/inexatidão/incompletude das informações administrativo-tributárias, cambiais ou comerciais necessárias ao controle. A informação descrita em lei inclui partes e endereços da transação, destinação, características comerciais, países de origem/procedência/aquisição e portos (art. 711, caput e § 1º). O mínimo é quinhentos reais (§ 2º). Para a mesma mercadoria aplica-se uma vez; para mercadorias distintas com classificação correta idêntica, há regra de agregação e aplicação única; a soma das multas não pode superar 10% do valor total das mercadorias na declaração (§§ 3º–5º). O art. 69 da Lei nº 10.833/2003 foi revogado pela LC nº 227/2026; o fundamento regulamentar atual também remete à MP nº 2.158-35/2001, art. 84.

#### Produtos de tabaco (RA, arts. 693 e 716)

Na hipótese do art. 693, aplica-se cumulativamente ao perdimento multa de dois reais por maço de cigarro, unidade de charuto/cigarrilha ou quilograma líquido de outro produto de tabaco apreendido. O auto da multa é lavrado depois da conclusão do processo de perdimento, salvo para prevenir decadência (art. 716).

### Sanções administrativas aos intervenientes

O art. 735 aplica-se a intervenientes nas operações de comércio exterior. As sanções são: advertência para as condutas do inciso I; suspensão de registro/licença/autorização/credenciamento/habilitação por até 12 meses nas hipóteses do inciso II; e cancelamento ou cassação nas hipóteses do inciso III. Entre as condutas estão falhas de registro, informação, tradução e consolidação, reincidência específica, cessão de senha, embaraço doloso à fiscalização e condenações judiciais transitadas em julgado. O inciso III, alínea “h”, inclui descumprimento de obrigações eleitorais: embora incomum, esse texto consta do dispositivo vigente e não é erro de transcrição. As anotações no registro são canceladas após 5 anos da aplicação definitiva; reinscrição após cancelamento/cassação só pode ser solicitada depois de 2 anos (art. 735, §§ 1º e 6º). A reincidência que permite suspensão exige nova infração pela mesma conduta dentro de 5 anos da advertência definitiva (§ 5º).

Competência: advertência e suspensão cabem ao titular da unidade da Receita Federal que apurou a infração; cancelamento/cassação cabe à autoridade competente para habilitar ou autorizar a atividade (art. 782). A autoridade considera natureza, gravidade, danos e antecedentes para definir suspensão (art. 735, § 4º). Essas sanções não afastam tributos, outras penalidades ou RFFP, quando cabíveis (§ 11).

### Relevação

O Ministro da Fazenda, mediante despacho fundamentado, pode relevar penalidades por infração sem falta ou insuficiência de tributo federal, diante de erro/ignorância escusável sobre matéria de fato ou por equidade ligada às características pessoais ou materiais, inclusive ausência de dolo. A decisão pode exigir correção prévia das irregularidades; a competência é delegável (RA, art. 736). Perdimento pode ser relevado mediante multa de 1% do valor aduaneiro, sem mais de uma relevação por mercadoria e antes de sua destinação; tributos, outras penalidades e acréscimos continuam exigíveis (arts. 712 e 737). Não confundir com o procedimento de abandono de veículo do art. 781.

### Contrabando, descaminho e insignificância

**Contrabando** (Código Penal, art. 334-A) é importar ou exportar mercadoria proibida, além das condutas equiparadas em lei. **Descaminho** (art. 334) é iludir, total ou parcialmente, o pagamento de direito ou imposto devido pela entrada, saída ou consumo de mercadoria. A subsunção depende dos fatos e da norma específica; não se deve tratar “contrabando” como categoria residual universal.

O descaminho é crime formal: para sua persecução, não se exige lançamento definitivo do tributo; o pagamento posterior não extingue sua punibilidade, conforme RHC 43.558/SP (STJ, 5ª Turma, julgado em 05/02/2015; DJe 13/02/2015). A Súmula Vinculante 24 do STF limita-se aos crimes materiais do art. 1º, I a IV, da Lei nº 8.137/1990, antes do lançamento definitivo, e não deve ser estendida ao descaminho.

**Descaminho.** Parâmetro de insignificância até vinte mil reais (Temas 157 e 1.218/STJ). A reiteração normalmente impede o reconhecimento, qualquer que seja o valor; excepcionalmente, o julgador avalia se a medida é socialmente recomendável.

**Contrabando de cigarros.** Até 1.000 maços (Tema 1.143/STJ), salvo reiteração. Tese modulada aos feitos ainda em curso em 13/09/2023.

**Cigarro eletrônico.** O limite de 1.000 maços não se aplica automaticamente. AgRg no REsp 2.184.785/PR (STJ, 5ª Turma, julgado em 14/04/2025, DJEN 24/04/2025): produto não consumível e importação proibida.

O limite do descaminho deriva de parâmetro jurisprudencial ligado ao art. 20 da Lei nº 10.522/2002 e às Portarias MF nº 75/2012 e nº 130/2012; não é autorização administrativa para deixar de apurar infrações. O Tema 1.218/STJ (REsp 2.083.701/SP e 2.091.651/SP, Terceira Seção, julgado em 28/02/2024, DJe 05/03/2024) firmou que a reiteração obsta a insignificância independentemente do valor, salvo conclusão concreta de que a medida seja socialmente recomendável; procedimentos penais e fiscais pendentes podem ser considerados, sem o prazo depurador do art. 64, I, do CP. O Tema 157/STJ (REsp 1.709.029/MG, Terceira Seção, julgado em 28/02/2018, DJe 04/04/2018) fixou o referencial de vinte mil reais para crimes tributários federais e descaminho.

No contrabando de cigarros, o Tema 1.143/STJ (REsp 1.971.993/SP e 1.977.652/SP, Terceira Seção, julgado em 13/09/2023, DJe 19/09/2023) admite insignificância até 1.000 maços, salvo reiteração, com modulação para processos ainda em curso no julgamento. Não transportar esse limite por analogia para cigarros eletrônicos: AgRg no REsp 2.184.785/PR, rel. Min. Ribeiro Dantas, 5ª Turma, julgado em 14/04/2025, DJEN 24/04/2025.

### Representação Fiscal para Fins Penais (RFFP)

A RFFP formaliza fatos que possam constituir crimes e é encaminhada ao Ministério Público Federal conforme a Portaria RFB nº 1.750/2018 e a legislação aplicável. O momento varia com o delito: o art. 83 da Lei nº 9.430/1996 prevê encaminhamento após decisão final administrativa para os crimes dos arts. 1º e 2º da Lei nº 8.137/1990 e crimes previdenciários ali indicados. Essa condição não deve ser estendida automaticamente a contrabando/descaminho. O art. 198, § 3º, I, do CTN ressalva o envio de representação ao órgão competente.

Para crimes materiais do art. 1º, I a IV, da Lei nº 8.137/1990, a Súmula Vinculante 24/STF impede tipificação antes do lançamento definitivo. Já contrabando e descaminho não dependem de lançamento definitivo para persecução, conforme orientação do STJ. O princípio da insignificância é apreciado judicialmente conforme os precedentes acima; isso não torna correta uma afirmação genérica de que toda RFFP deve seguir o mesmo rito ou aguardar o encerramento administrativo.

### Reforma tributária: vigência e efeitos

As infrações aduaneiras do RA e do Decreto-Lei nº 37/1966 continuam regidas por suas normas próprias. A LC nº 227/2026 incluiu na LC nº 214/2025 capítulo próprio sobre infrações e penalidades de IBS/CBS, inclusive art. 341-G, para obrigações acessórias desses tributos; trata-se de regime distinto das multas aduaneiras acima. A LC nº 227/2026 entrou em vigor na publicação de 14/01/2026, salvo dispositivos com efeitos expressamente postergados a 01/01/2027 (art. 182). A data de vigência não significa que todas as obrigações e penalidades de IBS/CBS tenham produção prática imediata.

No ano-calendário de 2026, a apuração informativa de IBS/CBS não tem efeitos tributários se cumpridas as obrigações acessórias; até o marco definido no Ato Conjunto RFB/CGIBS nº 1/2025, não se aplicam penalidades pela falta de campos IBS/CBS em documentos fiscais, sem afastar documentos dos tributos ainda vigentes (arts. 3º–5º). O próprio ato reserva normas específicas para comércio exterior. Assim, não se deve aplicar as multas IBS/CBS como se fossem penalidades aduaneiras atuais nem concluir que as obrigações atuais de importação/exportação foram suspensas.

### Mapa do regime sancionador

O esquema mostra as vias possíveis, que dependem da hipótese legal; elas não formam uma sequência obrigatória.
`;

proposed.callouts = [
  { type: 'warning', title: 'Perdimento de veículo exige análise do caso', text: 'No REsp 550.552/PR (STJ, 1ª Turma, 11/05/2004), afastou-se o perdimento diante de desproporção flagrante entre veículo e mercadorias. A proporcionalidade não dispensa a apuração da responsabilidade do proprietário prevista no art. 688, § 2º, do Regulamento Aduaneiro.' },
  { type: 'info', title: 'Responsabilidade por infrações tributárias', text: 'O CTN, art. 136, estabelece independência de intenção e efeitos, salvo disposição legal em contrário. Os arts. 106, II, e 112 preveem, respectivamente, hipóteses de retroatividade benigna e interpretação mais favorável em dúvida sobre norma sancionadora.' },
  { type: 'warning', title: 'RFFP e insignificância têm análises distintas', text: 'O parâmetro judicial de insignificância no descaminho considera valor e reiteração (Temas 157 e 1.218/STJ). O envio de RFFP observa o delito e o rito legal; a condição do art. 83 da Lei nº 9.430/1996 para crimes tributários materiais não é regra geral para descaminho e contrabando.' },
];

proposed.mermaid_mindmap = `flowchart TD
    A["Infração aduaneira"] --> B["Perdimento"]
    A --> C["Multa"]
    A --> D["Sanção administrativa"]
    B --> E["Mercadoria ou veículo: RA art. 774"]
    B --> F["Moeda: RA arts. 777 a 779"]
    C --> G["Processo fiscal: RA art. 768"]
    D --> H["Processo próprio: RA arts. 782 e 783"]
    I["Fato possivelmente criminoso"] --> J["RFFP conforme crime e lei"]`;

assert.equal(getMermaidSecurityIssue(proposed.mermaid_mindmap), null);
assert.equal(proposed.section_id, original.section_id);
assert.equal(proposed.topic_id, original.topic_id);
fs.writeFileSync(`${root}/proposta-retificacao-v3.json`, JSON.stringify(proposed, null, 2) + '\n', { flag: 'wx' });
