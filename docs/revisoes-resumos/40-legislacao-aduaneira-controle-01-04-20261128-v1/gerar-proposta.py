import json
import os

FOLDER = os.path.dirname(os.path.abspath(__file__))

SEC01_MD = """### Controle Aduaneiro: Competência e Finalidade

O **controle aduaneiro** compreende a fiscalização e o controle sobre o comércio exterior — entrada, permanência, trânsito e saída de **mercadorias, veículos e bagagens** em todo o território aduaneiro —, competência atribuída constitucionalmente ao **Ministério da Fazenda** e exercida pela **Secretaria Especial da Receita Federal do Brasil (RFB)** (CF/1988, art. 237), enquanto o controle migratório de **pessoas** e a polícia marítima, aeroportuária e de fronteiras incumbem à **Polícia Federal** (CF, art. 144, § 1º, III).

* **Natureza jurídica:** possui finalidade **precipuamente extrafiscal e regulatória** (tutela da segurança da sociedade, saúde pública, defesa sanitária/ambiental, propriedade intelectual e concorrência leal), sendo igualmente **essencial à defesa dos interesses fazendários nacionais** (CF, art. 237).

---

### Despacho Aduaneiro de Importação e Princípio da Universalidade

O **despacho de importação** é o procedimento fiscal mediante o qual é verificada a exatidão dos dados declarados pelo importador em relação à mercadoria importada, aos documentos apresentados e à legislação específica (Decreto nº 6.759/2009, art. 542).
* **Distinção fundamental:** não se confunde com a **conferência aduaneira**, que constitui uma **etapa interna** específica do despacho;
* **Local de realização (art. 544; DL nº 37/1966, art. 49):** pode ser efetuado tanto em **Zona Primária (ZP)** quanto em **Zona Secundária (ZS)**;
* **Subsistência e confissão de dívida (art. 549; DL nº 37/1966, arts. 44, parágrafo único, e 45):** as declarações do importador **subsistem para quaisquer efeitos fiscais** ainda que o despacho seja interrompido e a mercadoria abandonada, e constituem **confissão de dívida** quanto aos tributos nelas consignados (LC nº 214/2025, eficaz desde `1º/01/2026`).

Pelo **princípio da universalidade do despacho de importação** (DL nº 37/1966, art. 44; Decreto nº 6.759/2009, art. 543), **toda mercadoria procedente do exterior** — importada a título definitivo ou não, sujeita ou não ao pagamento do Imposto de Importação (II) — deve ser submetida a despacho de importação, **inclusive**:
1. A mercadoria **reimportada** (retorno do regime de exportação temporária); e
2. As mercadorias **desnacionalizadas** que retornem ao País nas hipóteses do art. 70, I a V (consignação não vendida, defeito técnico para reparo/substituição, mudança na sistemática do país importador, guerra/calamidade pública ou fatores alheios à vontade do exportador).

#### Exceções (Dispensa de Despacho) e Casos Especiais (arts. 547 e 548)
* **Mala diplomática e mala consular — dispensadas de despacho, mas com graus distintos de inviolabilidade (art. 547):**
  * *Requisitos comuns:* devem conter **sinais exteriores visíveis** que indiquem seu caráter, conter **tão somente documentos oficiais e objetos destinados a uso oficial** e ser entregues a pessoa formalmente credenciada;
  * **Mala diplomática (Convenção de Viena sobre Relações Diplomáticas — Decreto nº 56.435/1965, Art. 27, § 3º):** goza de **inviolabilidade absoluta** — **não pode ser aberta nem retida** em hipótese alguma;
  * **Mala consular (Convenção de Viena sobre Relações Consulares — Decreto nº 61.078/1967, Art. 35, § 3º):** goza de **inviolabilidade relativa** — em regra não pode ser aberta ou retida, **porém**, se houver **razões sérias** para crer que contenha algo além de correspondência, documentos ou objetos de uso oficial, as autoridades do Estado receptor podem **pedir que seja aberta em sua presença por representante autorizado do Estado que envia**; **se o pedido for recusado, a mala é devolvida ao lugar de origem**;
  * **Bagagem de viajante:** sujeita-se ao controle aduaneiro (salvo volume regularmente identificado como mala conduzido por correio diplomático/consular munido de documento oficial).
* **Urna funerária — NÃO é dispensada de despacho (art. 548):** submete-se a despacho de importação em **caráter prioritário e mediante rito sumário**, logo após a descarga, com base no conhecimento de carga ou documento equivalente, dependendo o desembaraço da **manifestação da autoridade sanitária competente**.

---

### Declarações Aduaneiras (DI vs. Duimp) e Modalidades de Despacho

A **declaração de importação** é o documento-base do despacho, contendo a identificação do importador e a identificação, a classificação fiscal, o valor aduaneiro e a origem da mercadoria (Decreto nº 6.759/2009, art. 551):
* **Transição tecnológica (DI → Duimp):** no âmbito do **Novo Processo de Importação (NPI)** no Portal Único de Comércio Exterior, ocorre o desligamento faseado da **DI** (Siscomex Importação) e a obrigatoriedade progressiva da **Declaração Única de Importação (Duimp)** conforme cronograma da **Portaria Coana nº 165/2024** (*atenção:* o registro de DI para operação já obrigatória em Duimp implica o **cancelamento da DI** pela fiscalização — art. 16, § 2º; em `2026`, os campos de CBS/IBS na Duimp têm caráter meramente informativo, sem recolhimento — ADCT, art. 125). Subsistem declarações próprias para situações específicas (como `DSI`, `DIR` nas remessas e `DRTU` no RTU).

Quanto à finalidade/regime, distinguem-se as **modalidades de despacho de importação** (IN SRF nº 680/2006):
* **Despacho para Consumo:** aplica-se às mercadorias ingressadas a **título definitivo** (destinadas à **nacionalização**), abrangendo o regime comum de importação (RIC), o *drawback* aplicável à importação definitiva de insumos, remessas postais/expressas submetidas ao RIC, mercadorias destinadas à ZFM ou a ALC sem incentivo suspensivo/isencional específico e a **nacionalização** de bens antes admitidos sob regime aduaneiro especial;
* **Despacho para Admissão em Regime Aduaneiro Especial ou Aplicado em Áreas Especiais:** aplica-se a bens que ingressam com **suspensão tributária** e permanência vinculada a finalidade/prazo determinados (ex.: admissão temporária, trânsito, entreposto aduaneiro, *Repetro*, ZPE e ingresso incentivado na ZFM ou em ALC — *nota histórica:* a saída posterior da ZFM/ALC para o restante do território nacional caracterizava o *despacho para internação*).

---

### Documentos Instrutivos e Guarda Documental (arts. 553 a 563)

Os documentos instrutivos são disponibilizados digitalmente por anexação ao **dossiê eletrônico** no Portal Único de Comércio Exterior, devendo o sujeito passivo manter os **originais em boa guarda e ordem pelo prazo decadencial (5 anos)** à disposição da RFB (Lei nº 10.833/2003, art. 70):

* **1. Documentos obrigatórios de regra geral (Decreto nº 6.759/2009, art. 553, *caput*, redação do Decreto nº 8.010/2013):**
  * **I — Via original do conhecimento de carga** (ou documento equivalente): constitui **prova de posse ou de propriedade** da mercadoria (art. 554; não se confunde com o *manifesto de carga*). Em regra, a cada conhecimento corresponde uma **única** declaração, salvo exceções da RFB como desdobramento ou consolidação (art. 555). Seus requisitos formais e transmissibilidade regem-se pela legislação comercial e civil, ressalvados os efeitos fiscais (art. 556; o endosso exige comprovação documental da transação comercial, salvo endosso bancário — IN SRF nº 680/2006, art. 18, §§ 4º e 5º). *Dispensa de juntada:* mercadoria acobertada por **CE-Mercante** ou **e-AWB** já informado eletronicamente (art. 18, § 2º, I, *d*);
  * **II — Via original da fatura comercial (*commercial invoice*), assinada pelo exportador** (ou representante legal, admitidas assinatura eletrônica/*blockchain* ou hipóteses de dispensa pela RFB — arts. 553, II, 559 e 562, IV e V): espelha a compra e venda internacional, devendo especificar as mercadorias em **português** ou em **idioma oficial do GATT (inglês, francês ou espanhol)** — ou em outro idioma com tradução a critério da autoridade aduaneira —, países de **origem** (produção ou última transformação substancial), **aquisição** e **procedência**, pesos, preço, moeda e *Incoterm* (art. 557). **Emendas, ressalvas ou entrelinhas** exigem autenticação pelo exportador (art. 557, parágrafo único). **Equiparação legal (art. 560):** o **conhecimento de carga aéreo** equipara-se à fatura comercial, para todos os efeitos, desde que contenha **quantidade, espécie e valor** das mercadorias;
  * **III — Comprovante de pagamento dos tributos**, se exigível.

* **2. Outros documentos exigíveis conforme a operação (art. 553, parágrafo único; IN SRF nº 680/2006, art. 18):**
  * **Romaneio de carga (*packing list*):** exigível **quando aplicável** (prática corrente para cargas fracionadas/embaladas, discriminando conteúdo, marcação e pesos de cada volume). É **dispensado** para **cargas a granel** e mercadorias não embaladas que **por si sós se identificam** (ex.: automóveis pelo chassi, máquinas por número de série). Quando exigível, sua falta na instrução sujeita o importador à multa de **R\\$ 500,00** (art. 728, VIII, *e*);
  * **Prova de origem (art. 563):** certificado de origem ou declaração/autodeclaração de origem idônea nos termos do acordo internacional quando pleiteado tratamento tarifário preferencial (*nos granéis ou perecíveis do Mercosul, a entrega pode ser postergada por até **15 dias** do registro mediante Termo de Responsabilidade, como condição para o desembaraço — art. 19-A da IN SRF nº 680/2006*);
  * **Documentos comprobatórios da transação comercial:** exigidos obrigatoriamente quando a DI/Duimp for selecionada para o **canal cinza** (correspondência comercial, cotações, fatura *proforma*, comprovantes financeiros, registros contábeis e contratos).

* **Descumprimento da guarda ou apresentação documental (Lei nº 10.833/2003, art. 70):** quanto aos documentos obrigatórios de instrução, existindo dúvida quanto ao preço, enseja arbitramento da base de cálculo e multas cumulativas de **5% do valor aduaneiro** (*não aplicável no curso do despacho até o desembaraço*) e **100% sobre a diferença de preço** — afastadas as multas se houver perda por incêndio, furto, roubo ou sinistro comunicado por escrito à RFB em até **48 horas** (§§ 2º e 3º)."""

SEC01_CALLOUTS = [
    {
        "type": "info",
        "title": "Conhecimento Aéreo como Fatura (art. 560) e Idiomas do GATT (art. 557)",
        "text": "O conhecimento de carga aéreo equipara-se à fatura comercial, para todos os efeitos, quando indicar quantidade, espécie e valor das mercadorias (art. 560). Na fatura comercial, a especificação das mercadorias pode vir em português ou em idioma oficial do GATT (inglês, francês ou espanhol), com emendas autenticadas pelo exportador.",
    },
    {
        "type": "warning",
        "title": "Mala Diplomática vs. Mala Consular e Dispensa do Romaneio",
        "text": "Tanto a mala diplomática quanto a consular são dispensadas de despacho (art. 547), mas só a mala diplomática tem inviolabilidade absoluta (CVRD, Art. 27, § 3º); na mala consular, havendo razões sérias, pode-se pedir abertura perante representante autorizado ou devolvê-la à origem se houver recusa (CVRC, Art. 35, § 3º). Já o romaneio (packing list) é dispensado para cargas a granel e bens autoidentificáveis.",
    },
]

SEC02_MD = """O fluxo do despacho aduaneiro de importação compreende as etapas de **registro da declaração (DI ou Duimp)**, **parametrização (seleção para canais de conferência)**, **distribuição**, **conferência aduaneira** e **desembaraço aduaneiro** (seguidas da entrega física pelo depositário).

### Registro da Declaração e Procedimentos Preliminares

Tem-se por **iniciado o despacho de importação na data do registro da declaração de importação** (numeração pela RFB no Siscomex ou no Portal Único — Decreto nº 6.759/2009, art. 545):

* **Denúncia espontânea — atenção aos dois limites legais (DL nº 37/1966, art. 102, §§ 1º e 2º, redação da Lei nº 12.350/2010; Decreto nº 6.759/2009, art. 683):**
  1. *Limite temporal (§ 1º):* **não se considera espontânea** a denúncia apresentada **a) no curso do despacho aduaneiro, até o desembaraço da mercadoria**; ou **b) após o início de qualquer outro procedimento fiscal**, mediante ato de ofício escrito praticado por servidor competente (*logo, após o desembaraço e antes de iniciada revisão aduaneira/procedimento de ofício, volta a caber denúncia espontânea*);
  2. *Limite material (§ 2º):* a denúncia espontânea exclui multas de natureza **tributária ou administrativa**, **COM EXCEÇÃO das penalidades aplicáveis na hipótese de mercadoria sujeita a pena de perdimento** (nunca afasta o perdimento).
* **Verificação prévia da mercadoria (IN SRF nº 680/2006, art. 10; Decreto nº 6.870/2009):** havendo **dúvidas quanto ao tratamento tributário ou aduaneiro**, inclusive para perfeita identificação visando à classificação fiscal ou descrição detalhada, o importador pode requerer, **antes do registro da declaração**, a verificação prévia (e até retirada de amostra sob controle aduaneiro, correndo gastos por conta e risco do interessado). Essa verificação prévia **não dispensa** eventual verificação física pela fiscalização na conferência aduaneira (§ 2º).
* **Requisitos gerais para o registro:**
  * **a)** habilitação e regularidade cadastral do importador para operar no comércio exterior;
  * **b)** licenciamento de importação (**LI** ou **LPCO** no Portal Único) deferido, quando exigível previamente ao registro (Decreto nº 6.759/2009, art. 550);
  * **c)** chegada e **presença de carga** registrada pelo depositário no recinto alfandegado (vinculação no Mantis/CCT), **ressalvado o despacho antecipado** (antes da chegada da mercadoria, inclusive *sobre águas* — art. 579, I);
  * **d)** pagamento dos tributos devidos e da Taxa Siscomex mediante débito automático em conta (ou solicitação de exoneração/dispensa aplicável).

#### Prazos para Início do Despacho e Caracterização de Abandono (arts. 546 e 642 a 644)

| Situação da Mercadoria (DL nº 1.455/1976, art. 23, II e III; Decreto nº 6.759/2009, arts. 546, 642 e 644) | Prazo para Iniciar (ou Retomar) o Despacho sob Pena de Abandono |
| :--- | :--- |
| **Recinto alfandegado de Zona Primária (ZP)** | Até **90 dias** contados da **descarga** (arts. 546, I, e 642, I, *a*). |
| **Recinto alfandegado de Zona Secundária (ZS)** | Até **45 dias** após esgotar-se o prazo de permanência de **75 dias** da entrada no recinto — total de **120 dias** (arts. 546, II, e 642, II, *b*, e § 2º). |
| **Regime de Entreposto Aduaneiro** | Até **45 dias** após esgotar-se o prazo de permanência no regime (art. 642, II, *a*). |
| **Remessa Postal Internacional (RPI) sujeita ao RIC** | Até **90 dias** do recebimento do **aviso de chegada** (arts. 546, III, e 642, I, *b*). |
| **Bagagem (acompanhada ou desacompanhada)** | Até **45 dias** da chegada ao País (art. 642, II, *c*). |
| **Despacho interrompido por ação ou omissão do importador** | **60 dias** de interrupção (art. 642, § 1º, II — não há abandono se a pendência independer do importador, como análise de órgão anuente). |
| **Ciência de relevação de perdimento / direito de retomar despacho ou RTU** | **30 dias** (arts. 642, § 1º, I, e 644, § 1º, II). |

* **Início ou retomada antes de aplicada a pena de perdimento (art. 643; Lei nº 9.779/1999, art. 18):** mesmo após vencidos os prazos do art. 642, **antes de aplicada a pena de perdimento**, o importador pode iniciar ou retomar o despacho pagando os tributos acrescidos de **juros e multa de mora** e as **despesas de permanência/armazenagem**. *(Nota:* nas importações de órgãos da **Administração Pública direta ou autarquias**, o decurso de prazo não configura dano ao Erário: a RFB comunica o órgão para iniciar/retomar o despacho em **30 dias**, encaminhando representação ao Ministério Público se inerte — art. 644, §§ 2º e 4º).*

---

### Parametrização (Seleção por Gerenciamento de Riscos) e Canal Único da Duimp

Registrada a declaração, procede-se à **parametrização** mediante **gerenciamento de riscos** (considerando regularidade fiscal, habitualidade, natureza/volume/valor, impostos, origem/procedência, capacidade operacional e econômico-financeira do importador e histórico de ocorrências — Decreto nº 6.759/2009, art. 564, parágrafo único; IN SRF nº 680/2006, art. 21):

* **Canal Verde:** registro do **desembaraço automático** pelo sistema, dispensados o exame documental e a verificação física (*ressalva:* pode ser **redirecionada** para outro canal antes da entrega se identificados elementos indiciários de irregularidade — IN SRF nº 680/2006, art. 21, § 2º);
* **Canal Amarelo:** realização obrigatória do **exame documental** e, não constatada irregularidade, desembaraço aduaneiro com dispensa da verificação física (*ressalva:* se a descrição da mercadoria estiver incompleta na declaração, o AFRFB pode condicionar o desembaraço à verificação física para confirmar classificação ou origem — art. 25, § 1º);
* **Canal Vermelho:** desembaraço condicionado obrigatoriamente ao **exame documental** e à **verificação física** da mercadoria;
* **Canal Cinza:** realização de **exame documental**, **verificação física** da mercadoria **e aplicação de procedimento especial de controle aduaneiro** para apurar elementos indiciários de **fraude**, inclusive quanto ao preço/valor aduaneiro declarado (interrompendo o despacho por até **60 dias, prorrogável por igual período** — IN RFB nº 1.986/2020, art. 11).

* **Poder de revisão do chefe do setor (IN SRF nº 680/2006, art. 49):** a seleção para qualquer canal não impede que o chefe do setor responsável pelo despacho, a qualquer tempo, determine verificação da mercadoria ou procedimento especial diante de fato ou indícios de irregularidade.
* **Canal Único na Duimp:** integra em **um único resultado** (`verde`, `amarelo`, `vermelho` ou `cinza`) a análise de risco da **RFB** e a dos **órgãos anuentes** (`verde`, `amarelo` ou `vermelho`), prevalecendo sempre o canal que exija o nível de controle mais amplo.

---

### Distribuição

Selecionada a DI ou Duimp para canal diverso do verde, a declaração é **distribuída a um Auditor-Fiscal da Receita Federal do Brasil (AFRFB)** responsável pela condução do despacho:
* **Quebra de jurisdição (NE Coana nº 4/2018):** a distribuição para análise pode recair sobre AFRFB lotado em **unidade da RFB distinta da unidade de despacho**, permanecendo a execução da **verificação física** com servidor lotado na unidade onde se encontra a carga (podendo ser executada por ATRFB sob supervisão do AFRFB — IN SRF nº 680/2006, art. 30);
* **Prioridade OEA (NE Coana nº 5/2017):** empresas certificadas como **Operador Econômico Autorizado (OEA)** gozam de prioridade na recepção documental, distribuição, conferência, desembaraço e entrega."""

SEC02_CALLOUTS = [
    {
        "type": "warning",
        "title": "Denúncia Espontânea: Curso do Despacho e Pena de Perdimento (art. 683)",
        "text": "Não há denúncia espontânea no curso do despacho aduaneiro, do registro da DI/Duimp até o desembaraço (nem após início de outro procedimento de ofício). Além disso, mesmo quando tempestiva, a denúncia espontânea exclui multas tributárias e administrativas, mas NUNCA afasta as penalidades aplicáveis a mercadoria sujeita a pena de perdimento (DL nº 37/1966, art. 102, §§ 1º e 2º).",
    },
    {
        "type": "info",
        "title": "Verificação Prévia (art. 10) e Redirecionamento do Canal Verde (art. 21, § 2º)",
        "text": "A verificação prévia requerida pelo importador antes do registro (em caso de dúvida quanto à identificação ou classificação) não dispensa posterior verificação física pela fiscalização. De igual modo, a seleção para o canal verde não impede o redirecionamento para conferência se surgirem indícios de irregularidade.",
    },
]

SEC02_MERMAID = """flowchart TD
    Reg["Registro da DI ou Duimp<br/>Início do Despacho"] --> Param["Parametrização por Risco<br/>RFB e Canal Único na Duimp"]
    Param --> Verde["Canal Verde<br/>Desembaraço automático"]
    Param --> Amarelo["Canal Amarelo<br/>Exame documental"]
    Param --> Vermelho["Canal Vermelho<br/>Documental e física"]
    Param --> Cinza["Canal Cinza<br/>Documental, física e antifraude"]"""

SEC03_MD = """### Finalidade, Abrangência e Locais da Conferência Aduaneira

A **conferência aduaneira** na importação compreende tanto aspectos **documentais** quanto **físicos**, tendo por finalidade (Decreto nº 6.759/2009, art. 564; IN SRF nº 680/2006, art. 24):
1. **Identificar o importador**;
2. **Verificar a mercadoria** e a correção das informações relativas à sua **natureza, classificação fiscal, quantificação e valor** (*mercadorias descritas de forma semelhante em diferentes declarações do mesmo contribuinte presumem-se idênticas, salvo prova em contrário — Lei nº 10.833/2003, art. 68*); e
3. **Confirmar o cumprimento de todas as obrigações**, fiscais e de outra natureza (administrativas, sanitárias, ambientais, defesa comercial), exigíveis em razão da importação.

Quanto ao **local de realização** (DL nº 37/1966, art. 49; Decreto nº 6.759/2009, art. 565), a conferência aduaneira pode ocorrer na **Zona Primária (ZP)** ou na **Zona Secundária (ZS)**. Quando realizada na **Zona Secundária**, poderá ser feita (art. 565, § 1º):
* **I —** em **recintos alfandegados** (ex.: portos secos);
* **II —** no **estabelecimento do importador**: **a)** em ato de fiscalização; ou **b)** como complementação da conferência iniciada na zona primária; ou
* **III —** excepcionalmente, em **outros locais** não alfandegados, mediante prévia anuência da autoridade aduaneira e observados os termos da RFB.

---

### Verificação Física: Competência, Presença Obrigatória e Perícia

* **Competência funcional (DL nº 37/1966, art. 50, *caput*; Decreto nº 6.759/2009, art. 566, *caput*; Lei nº 10.593/2002, art. 6º):** a verificação da mercadoria, na conferência aduaneira ou em outra ocasião, é realizada por **Auditor-Fiscal da Receita Federal do Brasil (AFRFB)** ou, **sob a sua supervisão**, por **Analista-Tributário da Receita Federal do Brasil (ATRFB)**.
* **Seleção, amostragem e perícia (arts. 568 e 569):** podem ser adotados **critérios de seleção e amostragem** (bem como inspeção não invasiva por escâneres e vigilância eletrônica) definidos pela RFB, podendo a fiscalização **solicitar perícia / assistência técnica** para quantificação ou identificação da mercadoria.
* **Regra de presença obrigatória e representação legal (art. 566, *caput* e §§ 1º a 3º):**
  * **Regra geral (*caput*):** realizada na presença do **viajante, do importador ou de seus representantes**;
  * **Mercadoria depositada em recinto alfandegado (§ 1º):** pode ser realizada na presença do **depositário ou de seus prepostos**, dispensada a exigência da presença do importador;
  * **Bagagem ou mercadoria sob responsabilidade do transportador (§ 2º):** pode ser realizada na presença do **transportador ou de seus prepostos**, dispensada a exigência da presença do viajante ou do importador;
  * **Efeito jurídico (§ 3º):** nas duas hipóteses acima, o **depositário** e o **transportador** (ou seus prepostos) **representam** o viajante ou o importador para efeitos de identificação, quantificação e descrição da mercadoria verificada.
* **Bagagem diplomática e consular (art. 567; CVRD, Art. 36, § 2º; CVRC, Art. 50, § 3º):** a bagagem dos integrantes de **missões diplomáticas** e de **repartições consulares de caráter permanente** **não está sujeita a verificação**, **salvo se existirem fundadas razões** para supor que contenha bens **I)** destinados a uso diverso do previsto nas Convenções de Viena ou **II)** de **importação proibida** (ou sujeitos a quarentena) — caso em que a verificação **deverá ocorrer na presença do interessado ou de representante formalmente autorizado** (parágrafo único).

---

### Interrupção do Curso do Despacho (art. 570)

Constatada, durante a conferência aduaneira, ocorrência que impeça o prosseguimento do despacho, este terá seu curso **interrompido** após o registro da exigência correspondente pelo **AFRFB** responsável (Decreto nº 6.759/2009, art. 570):
* **Hipóteses exemplificativas (§ 1º e § 4º):** **I)** não apresentação de documentos exigidos indispensáveis ao prosseguimento; **II)** não comparecimento do importador para assistir à verificação física quando sua presença for obrigatória; ou **III)** pendência de depósito/pagamento de ônus financeiros, cambiais ou obrigações semelhantes (*a paralisação por ação ou omissão do importador durante **60 dias** caracteriza abandono — art. 642, § 1º, II*);
* **Extravio ou avaria (§ 1º-A):** não havendo inconveniente, a autoridade aduaneira pode permitir o prosseguimento do despacho da mercadoria avariada ou da partida com extravio;
* **Exigência de crédito tributário ou direito *antidumping*/compensatório (§§ 2º e 3º):** o importador pode pagar independentemente de processo; havendo **manifestação de inconformidade**, o **AFRFB** efetua o **lançamento de ofício** em auto de infração segundo o rito do Decreto nº 70.235/1972 (PAF)."""

SEC03_CALLOUTS = [
    {
        "type": "warning",
        "title": "Presença na Verificação Física: Depositário e Transportador (art. 566, §§ 1º a 3º)",
        "text": "Em regra, a verificação física ocorre na presença do viajante, importador ou representante. Contudo, dispensa-se a presença destes quando realizada na presença do depositário ou prepostos (em recinto alfandegado, § 1º) ou do transportador ou prepostos (mercadoria/bagagem sob sua responsabilidade, § 2º), que passam a representá-los legalmente (§ 3º).",
    }
]

SEC03_MERMAID = """flowchart TD
    VF["Verificação Física da Mercadoria"] --> Exec["Competência: AFRFB<br/>ou ATRFB sob supervisão"]
    VF --> Pres["Presença Obrigatória"]
    VF --> Dipl["Bagagem Diplomática e Consular<br/>Dispensada salvo fundadas razões"]
    Pres --> Imp["Viajante, Importador<br/>ou Representante"]
    Pres --> Dep["Depositário ou Preposto<br/>em recinto alfandegado"]
    Pres --> Transp["Transportador ou Preposto<br/>sob sua custódia"]"""

SEC04_MD = """### Conceito, Comprovante e Distinção em face da Entrega Física

O **desembaraço aduaneiro** na importação é o ato pelo qual é **registrada a conclusão da conferência aduaneira** (DL nº 37/1966, art. 51, *caput*; Decreto nº 6.759/2009, art. 571, *caput*; IN SRF nº 680/2006, art. 48):
* **Comprovante eletrônico (art. 571, § 2º):** registrado o desembaraço no Siscomex (ou Portal Único), emite-se eletronicamente o documento comprobatório da importação (**Comprovante de Importação — CI** / extrato da Duimp desembaraçada);
* **Distinção entre desembaraço e entrega física:** o desembaraço encerra a conferência fiscal e autoriza a liberação aduaneira, **não se confundindo** com a **entrega física da mercadoria** pelo depositário ao importador (etapa subsequente disciplinada no art. 576). Na **entrega fracionada**, o desembaraço é registrado por ocasião do último lote (IN SRF nº 680/2006, art. 61, § 4º);
* **Hipóteses excepcionais de entrega antecipada ou laudo pendente (arts. 579 e 579-A; IN SRF nº 680/2006, arts. 47 e 48-A):** a RFB pode autorizar a **entrega antecipada** antes de concluída a conferência (ex.: cargas perecíveis, perigosas, impossibilidade de armazenagem ou bens de pesquisa científica com tratamento prioritário equivalente a perecíveis) e, quando a conclusão depender **unicamente de resultado de análise laboratorial** (sem indício de proibição/restrição ou novo licenciamento), permite-se o desembaraço mediante **Termo de Entrega de Mercadoria Objeto de Ação Fiscal**.

---

### Condições Legais e Impedimentos ao Desembaraço (arts. 571 a 575)

Não será desembaraçada a mercadoria enquanto pendente qualquer das exigências legais abaixo:

1. **Exigência de crédito tributário pendente na conferência e desembaraço mediante garantia (art. 571, § 1º, I; DL nº 1.455/1976, art. 39; IN SRF nº 680/2006, art. 48, §§ 1º e 8º a 11):**
   * *Regra:* exigência de crédito tributário pendente de atendimento **impede o desembaraço**;
   * *Exceção (garantia em litígio administrativo):* havendo manifestação de inconformidade e impugnação ao Auto de Infração, autoriza-se o desembaraço mediante **prestação de garantia** sob a forma de **depósito em dinheiro, fiança bancária ou seguro aduaneiro** no montante exigido (Portaria MF nº 389/1976);
   * *Vedações ao desembaraço por garantia em litígio (IN SRF nº 680/2006, art. 48, § 11):* **não cabe** quando houver **a)** indícios de restrição ou proibição de permanência/consumo no País; **b)** desatendimento das condições de isenção ou redução pleiteada; **c)** regimes aduaneiros especiais (exceto *drawback*, Recof, Recof-Sped e exportação temporária); ou **d)** litígio versando sobre **pena de perdimento**.
2. **Apresentação dos documentos instrutivos obrigatórios (art. 571, § 1º, II):** conhecimento de carga, fatura comercial e comprovante de tributos (bem como Certificado de Origem postergado por Termo de Responsabilidade em granéis/perecíveis do Mercosul).
3. **Controles especiais, financeiros ou cambiais (art. 572):** prévio cumprimento das exigências de órgãos anuentes e de eventuais ônus financeiros ou cambiais.
4. **Informação do AFRMM (art. 575; Lei nº 10.893/2004, art. 12):** informação eletrônica do pagamento, da isenção ou da não incidência do **Adicional ao Frete para a Renovação da Marinha Mercante (AFRMM)** na via aquaviária — exigida **inclusive na hipótese de entrega antes do desembaraço** (§ 1º).

#### Vedações Especiais: Decisão Judicial Precária (art. 573) e Mercadorias Nocivas (art. 574)

* **Apreensão anulada por decisão judicial NÃO transitada em julgado (art. 573; DL nº 37/1966, art. 165, *caput*):** o eventual desembaraço dependerá, **sempre**, da **prestação prévia de garantia**, na forma de **depósito ou fiança idônea**, cobrindo o valor das **multas** e das **despesas de regularização cambial** emitidas pela autoridade aduaneira, **além do pagamento dos tributos devidos**.
* **Proibição absoluta de desembaraço — mercadorias nocivas ou irregulares em controle sanitário/ambiental (art. 574, redação do Decreto nº 8.010/2013):** **não serão desembaraçadas** mercadorias consideradas pelos órgãos competentes **nocivas à saúde, ao meio ambiente ou à segurança pública**, ou que **descumpram controles sanitários, fitossanitários ou zoossanitários** (**ainda que em decorrência de avaria**).
  * *Providência obrigatória:* devem ser **obrigatoriamente devolvidas ao exterior** ou, caso a legislação permita, **destruídas sob controle aduaneiro, às expensas do obrigado** (aplicável inclusive quando não houver DI registrada — § 2º);
  * *Ordem legal dos obrigados (art. 574, § 3º):* **I)** o **importador**; **II)** o **transportador**, se não identificado o importador; ou **III)** o **depositário**, se o importador ou o transportador não cumprir a obrigação no prazo de **30 dias** da determinação da autoridade aduaneira (sob pena de suspensão de registro/atuação — § 1º).

---

### Cancelamento da Declaração de Importação ou Duimp (art. 577)

A autoridade aduaneira poderá **cancelar** declaração já registrada, **de ofício ou a pedido fundamentado do importador**, nas hipóteses taxativas disciplinadas pela RFB (Decreto nº 6.759/2009, art. 577; IN SRF nº 680/2006, art. 63; Portaria Coana nº 165/2024, art. 15):
* **Responsabilidade preservada (art. 577, parágrafo único):** o cancelamento da declaração **NÃO exime o importador da responsabilidade por eventuais delitos ou infrações** apurados antes ou depois do ato;
* **Impedimentos ao cancelamento:** **não** será autorizado quando houver **indícios de infração aduaneira** pendentes de apuração ou quando se tratar de mercadoria sujeita a **pena de perdimento**."""

SEC04_CALLOUTS = [
    {
        "type": "warning",
        "title": "Garantia em Decisão Não Transitada (art. 573) e Mercadoria Nociva (art. 574)",
        "text": "Se a apreensão foi anulada por decisão judicial não transitada em julgado, o desembaraço exige sempre garantia prévia (depósito ou fiança idônea) para multas e despesas cambiais, além do pagamento dos tributos (art. 573). Já mercadorias nocivas à saúde, ao meio ambiente ou à segurança, ou com infração sanitária/fitossanitária/zoossanitária (mesmo por avaria), nunca são desembaraçadas: devem ser devolvidas ao exterior ou destruídas às expensas do obrigado (art. 574).",
    }
]

SEC04_MERMAID = """flowchart TD
    DA["Desembaraço Aduaneiro<br/>Conclusão da Conferência"] --> Regra["Requisitos Cumpridos<br/>Documentos, Tributos, Anuentes e AFRMM"]
    DA --> Lit["Exigência Tributária Impugnada<br/>Garantia salvo perdimento ou proibição"]
    DA --> DecJud["Apreensão Anulada sem Trânsito<br/>Garantia de multas e despesas + Tributos"]
    DA --> Nociva["Mercadoria Nociva ou Irregular Sanitária<br/>Vedado desembaraço"]
    Nociva --> Dest["Devolução ao exterior ou destruição<br/>Importador, Transportador ou Depositário"]"""

raw_path = r"C:\Users\Naussen\.gemini\antigravity\brain\0854c539-b3e1-4baa-b28f-49e15bad6dd2\scratch\controle_01_04_raw.json"
with open(raw_path, "r", encoding="utf-8") as f:
    raw_sections = json.load(f)

updates = {
    "controle-aduaneiro-de-mercadorias-sec-01": (SEC01_MD, SEC01_CALLOUTS, None),
    "controle-aduaneiro-de-mercadorias-sec-02": (SEC02_MD, SEC02_CALLOUTS, SEC02_MERMAID),
    "controle-aduaneiro-de-mercadorias-sec-03": (SEC03_MD, SEC03_CALLOUTS, SEC03_MERMAID),
    "controle-aduaneiro-de-mercadorias-sec-04": (SEC04_MD, SEC04_CALLOUTS, SEC04_MERMAID),
}

proposed = []
for row in raw_sections:
    sid = row["section_id"]
    md, callouts, mindmap = updates[sid]
    assert "\t" not in md, f"Unexpected tab in {sid}"
    proposed.append(
        {
            "section_id": row["section_id"],
            "content_unit_id": row["content_unit_id"],
            "stable_key": row["stable_key"],
            "topic_id": row["topic_id"],
            "title": row["title"],
            "sort_order": row["sort_order"],
            "content_markdown": md,
            "callouts": callouts,
            "mnemonics": row["mnemonics"],
            "flashcards": row["flashcards"],
            "mermaid_mindmap": mindmap,
        }
    )

out_path = os.path.join(FOLDER, "proposta.json")
with open(out_path, "w", encoding="utf-8", newline="\n") as f:
    json.dump(proposed, f, ensure_ascii=False, indent=2)
    f.write("\n")

print(f"Generated proposta.json with {len(proposed)} sections.")
