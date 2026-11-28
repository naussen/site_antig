# -*- coding: utf-8 -*-
import json
from pathlib import Path

batch_dir = Path(r"C:\PRO\revisoes-resumos\orquestracao-03-54\saneamento-onda-7\40-legislacao-aduaneira\tributos-05-06-20261128-v1")
batch_dir.mkdir(parents=True, exist_ok=True)

prev_preimage = json.loads(
    Path(r"C:\PRO\revisoes-resumos\orquestracao-03-54\saneamento-onda-7\40-legislacao-aduaneira\tributos-01-04-20261128\preimagem.json").read_text(encoding="utf-8")
)

orig_by_id = {
    s["section_id"]: s
    for s in prev_preimage["sections"]
    if s["section_id"] in (
        "tributos-incidentes-no-comercio-exterior-sec-05",
        "tributos-incidentes-no-comercio-exterior-sec-06",
    )
}

# ==============================================================================
# SEÇÃO 05 — PIS-Importação e Cofins-Importação
# ==============================================================================
sec05_md = """### Fato Gerador (Material e Temporal)

O **PIS/Pasep-Importação** e a **Cofins-Importação** (CF/1988, arts. 149, § 2º, II, e 195, IV; Lei nº 10.865/2004; Decreto nº 6.759/2009, arts. 250 a 292) possuem dois fatos geradores distintos conforme o objeto da operação (Lei nº 10.865/2004, art. 3º, I e II):

* **1. Na importação de bens estrangeiros:** a **entrada de bens estrangeiros no território nacional** (território aduaneiro — art. 3º, I; Decreto nº 6.759/2009, art. 251).
  * *Extravio e quebra a granel (art. 251, §§ 1º a 3º):* consideram-se entrados os bens constantes como importados cujo extravio seja verificado pela autoridade aduaneira, **exceto** malas e remessas postais internacionais e quebra/decréscimo em mercadoria a granel **até 1%**. Se a quebra a granel **exceder 1%**, o PIS/Cofins-Importação incide **apenas sobre o que exceder 1%** (como no IPI-Importação, e diferentemente do II).
* **2. Na importação de serviços do exterior:** o **pagamento, o crédito, a entrega, o emprego ou a remessa de valores** a residentes ou domiciliados no exterior como contraprestação por serviço prestado executado no País ou executado no exterior cujo resultado se verifique no País (Lei nº 10.865/2004, arts. 1º, § 1º, e 3º, II — *atenção:* **não** ocorre "entrada física" de serviço no território aduaneiro).
  * *Não incidência para evitar bitributação (art. 2º, X):* as contribuições **não incidem** sobre o custo do transporte internacional e de outros serviços que já tiverem sido computados no **valor aduaneiro** que serviu de base de cálculo na importação do bem.

Para efeito de cálculo (elemento **temporal** — Lei nº 10.865/2004, art. 4º; Decreto nº 6.759/2009, art. 252), considera-se ocorrido o fato gerador:
* **a) Na data do registro da Declaração de Importação (DI)** de bens submetidos a **despacho para consumo**, inclusive no despacho para consumo de bens antes admitidos sob regime suspensivo do II (*nota:* na **admissão temporária para utilização econômica**, os tributos federais, incluídos PIS/Cofins-Importação, são pagos proporcionalmente ao tempo de permanência na data do registro da declaração de admissão — Decreto nº 6.759/2009, arts. 373 e 374);
* **b) No dia do lançamento do correspondente crédito tributário**, quanto aos bens constantes de manifesto ou declaração equivalente cujo **extravio** tenha sido verificado pela autoridade aduaneira (Decreto nº 6.759/2009, art. 252, II, na redação do Decreto nº 8.010/2013);
* **c) Na data do vencimento do prazo de permanência dos bens em recinto alfandegado**, **se iniciado o respectivo despacho aduaneiro antes de aplicada a pena de perdimento** por abandono (Lei nº 10.865/2004, art. 4º, III; Decreto nº 6.759/2009, art. 252, III, c/c art. 689, XXI);
* **d) Na data do pagamento, crédito, entrega, emprego ou remessa de valores**, na importação de **serviços** (Lei nº 10.865/2004, art. 4º, IV).

---

### Base de Cálculo, Jurisprudência do STF e Alíquotas

| Operação | Base de Cálculo (Lei nº 10.865/2004, art. 7º) | Alíquotas-Regra (art. 8º, I e II, redação da Lei nº 13.137/2015) |
| :--- | :--- | :--- |
| **Importação de Bens** | **Valor Aduaneiro (VA)** puro (CF, art. 149, § 2º, III, *a*; Lei nº 10.865/2004, art. 7º, I, na redação da Lei nº 12.865/2013). | **2,1%** (PIS/Pasep-Importação) e **9,65%** (Cofins-Importação) — total de **11,75%**, ressalvadas alíquotas diferenciadas/específicas por NCM (fármacos, perfumaria, máquinas/veículos, autopeças, combustíveis, papel imune etc.) e o acréscimo temporário da Cofins-Importação do art. 8º, §§ 21 e 21-A (**0,6%** em **2026**, vedado crédito sobre esse adicional pelo art. 15, § 1º-A). |
| **Importação de Serviços** | Valor pago, creditado, entregue, empregado ou remetido ao exterior, **antes da retenção do IR**, **acrescido do ISS e do valor das próprias contribuições** (cálculo "por dentro" — art. 7º, II). | **1,65%** (PIS/Pasep-Importação) e **7,6%** (Cofins-Importação) — total de **9,25%**. |

* **Distinção jurisprudencial obrigatória no STF (Tema 1 vs. Tema 69):**
  * **Tema 1 da Repercussão Geral (`RE 559.937`, trânsito em julgado em 2014 — específico da importação):** declarou **inconstitucional** a parte primitiva do art. 7º, I, da Lei nº 10.865/2004 (ainda reproduzida literalmente no texto não atualizado do art. 253 do Decreto nº 6.759/2009) que somava ao valor aduaneiro o **ICMS incidente no desembaraço** e o **valor das próprias contribuições**. A Lei nº 12.865/2013 adequou a Lei nº 10.865/2004, fixando exclusivamente o **valor aduaneiro**.
  * **Tema 69 da Repercussão Geral (`RE 574.706` — "Tese do Século"):** refere-se ao PIS/Cofins **internos** sobre o faturamento/receita bruta (exclusão do ICMS destacado na nota fiscal), **não** devendo ser confundido com o precedente específico da importação (`RE 559.937` / Tema 1).

### Pagamento e Não Cumulatividade (Créditos)

* **Prazo de recolhimento (Lei nº 10.865/2004, art. 13; Decreto nº 6.759/2009, art. 259):**
  * *Importação de bens:* na **data do registro da DI** (no caso de vencimento da permanência em recinto com despacho iniciado antes do perdimento, recolhe-se no registro da DI com acréscimos legais contados do vencimento do prazo no recinto — art. 259, parágrafo único);
  * *Importação de serviços:* na **data do pagamento, crédito, entrega, emprego ou remessa** ao exterior.
* **Créditos na não cumulatividade (art. 15):** pessoas jurídicas sujeitas ao regime não cumulativo de PIS/Cofins (Leis nº 10.637/2002 e nº 10.833/2003) podem descontar créditos das contribuições **efetivamente pagas** na importação de bens para revenda, insumos, energia elétrica, aluguéis/arrendamento mercantil e máquinas/equipamentos do ativo imobilizado (exceto sobre o adicional temporário da Cofins-Importação do § 21 — art. 15, § 1º-A).

---

### Sujeito Passivo

#### Contribuintes (Lei nº 10.865/2004, art. 5º; Decreto nº 6.759/2009, art. 254)
1. **Na importação de bens:** o **importador** (PF ou PJ que promova a entrada de bens estrangeiros no território nacional), equiparando-se a ele o **destinatário de remessa postal internacional (RPI)** indicado pelo remetente e o **adquirente de mercadoria entrepostada**;
2. **Na importação de serviços:** a PF ou PJ **contratante de serviços** de residente ou domiciliado no exterior; ou o **beneficiário do serviço**, na hipótese em que o contratante também resida ou seja domiciliado no exterior.

#### Responsáveis Solidários na Importação de Bens (Lei nº 10.865/2004, art. 6º; Decreto nº 6.759/2009, art. 255)
1. O **adquirente de bens estrangeiros**, no caso de importação realizada por sua **conta e ordem**, por intermédio de pessoa jurídica importadora (*nota comparativa:* enquanto a LC nº 227/2026 qualificou o adquirente por conta e ordem como *contribuinte* no art. 31, parágrafo único, do DL nº 37/1966 para o II, o **art. 6º, I, da Lei nº 10.865/2004** permanece vigente em **2026** qualificando-o expressamente como **responsável solidário** no PIS/Cofins-Importação);
2. O **transportador**, quando transportar bens procedentes do exterior ou sob controle aduaneiro, inclusive em percurso interno;
3. O **representante, no País, do transportador estrangeiro**;
4. O **depositário** (qualquer pessoa incumbida da custódia de bem sob controle aduaneiro);
5. O **expedidor**, o **operador de transporte multimodal (OTM)** ou **qualquer subcontratado** para a realização do transporte multimodal.

---

### Desonerações Especiais: Suspensão vs. Alíquota Zero e Transição Tributária

Além da extensão das regras de suspensão dos **regimes aduaneiros especiais** do II/IPI (Lei nº 10.865/2004, art. 14) e das isenções legais (art. 9º — entes públicos, missões diplomáticas, organismos internacionais, amostras sem valor comercial, RPI para PF/RTS, bagagem/RTE, loja franca, drawback isenção, pesquisa científica/CNPq e objetos de arte para museus, com prazo de liberação de **3 anos** do registro da DI no art. 10, parágrafo único, II), destacam-se os regimes de incentivo:

* **Suspensão do Pagamento (conversível em alíquota 0% após cumpridas as condições/prazos legais):**
  * **REPES** (*Regime Especial de Tributação para a Plataforma de Exportação de Serviços de TI* — Lei nº 11.196/2005, arts. 1º a 11, atualizados pela **Lei nº 15.504, de 15/09/2026**): suspensão na importação direta de **bens novos** para o ativo imobilizado e de **serviços** destinados ao desenvolvimento, no País, de *software* e serviços de TI (exceto *datacenter*), por PJ com compromisso de exportação igual ou superior a **50%** de sua receita bruta anual (vedado ao Simples Nacional);
  * **REDATA** (*Regime Especial de Tributação para Serviços de Datacenter* — Lei nº 11.196/2005, arts. 11-A a 11-J, incluídos pela **Lei nº 15.504/2026**): suspensão na importação (inclusive por conta e ordem) de componentes eletrônicos e produtos de TIC para o ativo imobilizado de PJ habilitada (ou coabilitada), mediante compromissos de oferta interna, energia limpa/eficiência hídrica e PD&I (quanto a PIS/Cofins e IPI, produz efeitos até **31/12/2026** — art. 11-J, parágrafo único);
  * **RECAP** (*Regime Especial de Aquisição de Bens de Capital para Empresas Exportadoras* — Lei nº 11.196/2005, arts. 12 a 16): suspensão na importação direta de **máquinas, aparelhos, instrumentos e equipamentos, novos**, para o ativo imobilizado de **PJ preponderantemente exportadora** — receita bruta de exportação igual ou superior a **50%** no ano anterior (Lei nº 12.715/2012; o texto do art. 272 do Decreto nº 6.759/2009 ainda exibe o percentual antigo de 70%) — ou por estaleiro naval brasileiro (REB), vedado ao Simples Nacional e ao lucro presumido/cumulativo;
  * **REIDI** (*Regime Especial de Incentivos para o Desenvolvimento da Infraestrutura* — Lei nº 11.488/2007, arts. 1º a 5º, atualizada pelas Leis nº 15.269/2025 e **nº 15.506, de 16/09/2026**): suspensão por até **5 anos** da habilitação na importação direta de máquinas/equipamentos novos, **materiais de construção** e **serviços** destinados a obras de infraestrutura incorporadas ao ativo imobilizado nos setores de transportes, portos, energia (incluído armazenamento), saneamento básico, irrigação e mineração de minerais críticos e estratégicos;
  * **Zona Franca de Manaus (ZFM):** suspensão na importação, por empresas localizadas na ZFM com projeto aprovado pela SUFRAMA, tanto de **insumos** (matérias-primas, produtos intermediários e materiais de embalagem para industrialização na ZFM — Lei nº 10.865/2004, arts. 14, § 1º, e 14-A) quanto de **máquinas e equipamentos novos** para o ativo imobilizado (Lei nº 11.196/2005, art. 50, convertendo-se em alíquota zero após **18 meses**).
  * *(Outras suspensões específicas no RA:* matérias-primas, produtos intermediários e materiais de embalagem para PJ preponderantemente exportadora — art. 276 / Lei nº 10.865/2004, art. 40, com patamar legal de **50%**; acetona para defensivos agropecuários — art. 291; e óleo *bunker* para cabotagem e apoio portuário/marítimo — art. 292).*

* **Redução Direta a Alíquota Zero (0%):**
  * **PADIS** (*Programa de Apoio ao Desenvolvimento Tecnológico da Indústria de Semicondutores* — Lei nº 11.484/2007, arts. 1º a 11, atualizada pelas Leis nº 14.968/2024 e **nº 15.503, de 14/09/2026**): alíquota **0%** na importação de **máquinas, equipamentos, *softwares* e também insumos** destinados às atividades habilitadas (semicondutores, *displays*, células/painéis fotovoltaicos e acumuladores elétricos), admitida importação por conta e ordem;
  * **PATVD — Atenção (histórico / revogado desde 1º/01/2025):** o *Programa de Apoio ao Desenvolvimento Tecnológico da Indústria de Equipamentos para TV Digital* (arts. 284–285 do Decreto nº 6.759/2009) teve seu prazo de redução exaurido em `2017` (art. 66 da Lei nº 11.484/2007) e foi **expressamente revogado pela Lei nº 14.968/2024** (arts. 12 a 22 revogados a partir de `01/01/2025`), permanecendo no texto do Regulamento Aduaneiro apenas como registro histórico não vigente em **2026**.

* **Transição da Reforma Tributária (EC nº 132/2023 e LC nº 214/2025):** em **2026**, o PIS/Pasep-Importação e a Cofins-Importação permanecem **plenamente em vigor** (ADCT, art. 125). A partir de **1º/01/2027**, essas contribuições serão **extintas** e substituídas pela **Contribuição sobre Bens e Serviços (CBS)** incidente na importação (ADCT, art. 126, I, *a*, e II; LC nº 214/2025, art. 542, XXIII, XXXIV, XXXVII e XXXVIII)."""

sec05_callouts = [
    {
        "type": "info",
        "title": "STF Tema 1 (RE 559.937) vs. Tema 69 (RE 574.706)",
        "text": "Na importação de bens, o precedente específico do STF é o **RE 559.937 (Tema 1)**, que julgou inconstitucional somar ao valor aduaneiro o ICMS do desembaraço e as próprias contribuições (Lei nº 10.865/2004, art. 7º, I). Não confunda com o **RE 574.706 (Tema 69)**, que excluiu o ICMS da base do PIS/Cofins internos sobre o faturamento, nem com a importação de **serviços**, na qual permanecem o ISS e o cálculo 'por dentro' (art. 7º, II).",
    }
]

sec05_mnemonics = [
    {
        "key": "R -> S",
        "meaning": "Regimes iniciados com R (REPES, REDATA, RECAP, REIDI) geram Suspensão.",
        "description": "Mnemônico para lembrar que os regimes especiais iniciados pela letra R (seguida de S no alfabeto) suspendem o pagamento de PIS/Cofins-Importação, convertendo-se em alíquota 0% após cumpridos os requisitos legais (ao lado da ZFM).",
    },
    {
        "key": "P -> Alíquota 0%",
        "meaning": "PADIS (vigente) gera redução direta à Alíquota Zero (PATVD é histórico/revogado).",
        "description": "Mnemônico para associar o PADIS (Lei nº 11.484/2007, semicondutores/displays/fotovoltaicos) diretamente à alíquota 0% de PIS/Cofins-Importação, lembrando que o antigo PATVD teve vigência encerrada e foi revogado pela Lei nº 14.968/2024.",
    },
]

# ==============================================================================
# SEÇÃO 06 — PIS e Cofins na Importação de Cigarro (+ CIDE-Combustíveis + Taxa Siscomex)
# ==============================================================================
sec06_md = """*Nota de escopo da seção:* além do regime especial de **PIS/Pasep e Cofins na importação de cigarros** (Título III do Livro III do Decreto nº 6.759/2009, arts. 293 a 297), esta seção reúne os dois últimos tributos do Livro III do Regulamento Aduaneiro: a **CIDE-Combustíveis** (Título IV, arts. 298 a 305) e a **Taxa de Utilização do Siscomex** (Título V, art. 306).

### PIS/Pasep e Cofins na Importação de Cigarros

#### Sujeição Passiva e Alcance da Substituição Tributária
* **Contribuinte e substituto tributário:** o importador de cigarros (código NCM `2402.20.00`) sujeita-se ao recolhimento de PIS/Pasep e Cofins cumulativamente na condição de **contribuinte** (operação própria) e de **contribuinte substituto dos comerciantes atacadistas e varejistas** (Lei nº 9.532/1997, art. 53; **Lei nº 10.865/2004, art. 29**, que estendeu expressamente a substituição ao **comerciante atacadista**, além do varejista referido no art. 293 do Decreto nº 6.759/2009).
* **Cumulatividade com o PIS/Cofins-Importação:** essa cobrança por substituição da cadeia interna **não prejudica** a exigência normal do PIS/Pasep-Importação e da Cofins-Importação devidos na entrada da mercadoria estrangeira (Decreto nº 6.759/2009, art. 297).

#### Cálculo, Pagamento e Importação por Conta e Ordem
* **Cálculo:** observa as **mesmas normas aplicáveis aos fabricantes de cigarros nacionais** (Lei nº 9.532/1997, art. 53; Lei nº 11.196/2005, art. 62, com multiplicadores legais sobre o preço de venda no varejo — *percentual de 291,69%* na Cofins e *coeficiente de 3,42* no PIS/Pasep; Decreto nº 6.759/2009, art. 294).
* **Pagamento:** deve ser efetuado na **data do registro da Declaração de Importação (DI)** no Siscomex (Lei nº 9.532/1997, art. 54; Decreto nº 6.759/2009, art. 295). Se concedido benefício condicionado à destinação e houver desvio de finalidade, exigem-se as contribuições e penalidades cabíveis como se o benefício não existisse (art. 296-A c/c art. 258-A).
* **Importação por conta e ordem de terceiro (MP nº 2.158-35/2001, art. 81; Decreto nº 6.759/2009, art. 296):** aplicam-se à pessoa jurídica **adquirente** de mercadoria estrangeira importada por sua conta e ordem, por intermédio de PJ importadora, as normas de incidência de PIS/Pasep e Cofins sobre a receita bruta do importador.
  * *Presunção legal de conta e ordem (art. 296, parágrafo único; Lei nº 10.637/2002, art. 27; Lei nº 11.281/2006, art. 11, § 2º):* presume-se realizada por conta e ordem de terceiro a operação de comércio exterior efetuada **a) mediante utilização de recursos deste**; **ou b) em desacordo com os requisitos e condições** estabelecidos pela RFB para a atuação na **importação por encomenda**.
* **Nota de transição (LC nº 214/2025, art. 542, VI, XII, XXIII e XXXIV):** permanecem vigentes em **2026**, sendo revogados apenas a partir de **1º/01/2027** com a entrada em vigor da CBS e do Imposto Seletivo.

---

### CIDE-Combustíveis (CF, arts. 149 e 177, § 4º; Lei nº 10.336/2001; Decreto nº 6.759/2009, arts. 298 a 305)

#### Incidência e Fato Gerador
Incide nas operações de **importação** e de **comercialização no mercado interno** (sendo **imune nas receitas de exportação** — CF, art. 149, § 2º, I; Lei nº 10.336/2001, art. 3º, § 2º) de:
1. **Gasolinas** e suas correntes;
2. **Diesel** e suas correntes (*correntes:* hidrocarbonetos líquidos derivados de petróleo ou de gás natural utilizados em mistura mecânica para produção de gasolinas ou diesel, conforme normas da ANP — art. 299, parágrafo único);
3. **Querosene de aviação** e outros querosenes;
4. **Óleos combustíveis** (*fuel-oil*);
5. **Gás liquefeito de petróleo (GLP)**, inclusive o derivado de gás natural e de nafta (*exceto propano/butano destinados a propelentes em aerossol até o limite da ANP/RFB no mercado interno — Lei nº 10.336/2001, art. 3º, § 3º*); e
6. **Álcool etílico combustível**.

#### Base de Cálculo, Alíquotas Específicas e Princípios Constitucionais
* **Base de cálculo (art. 302; Lei nº 10.336/2001, art. 4º):** é a **unidade de medida legalmente estabelecida para cada produto**, correspondente a **metro cúbico ($\\text{m}^3$)** para gasolinas, diesel, querosenes e álcool etílico combustível, e a **tonelada ($\\text{t}$)** para óleos combustíveis e GLP (Lei nº 10.336/2001, art. 5º, I a VIII — *atenção:* **não** é exclusivamente $\\text{m}^3$ para todos os combustíveis).
* **Alíquotas e regime constitucional (CF, art. 177, § 4º, I, *b*; Lei nº 10.336/2001, arts. 5º e 9º):**
  1. As **alíquotas máximas** são específicas e fixadas em **lei** (R\\$ por $\\text{m}^3$ ou R\\$ por $\\text{t}$, conforme o produto), diferenciadas por uso ou combustível;
  2. Podem ser **reduzidas e restabelecidas por ato do Poder Executivo** (até o teto da lei), configurando **mitigação da legalidade tributária** e **exceção à anterioridade anual (de exercício)** (CF, art. 177, § 4º, I, *b*);
  3. **Atenção em prova — Anterioridade Nonagesimal (90 dias):** a exceção constitucional do art. 177, § 4º, I, *b*, afasta apenas o art. 150, III, *b* (anterioridade anual), **NÃO afastando a anterioridade nonagesimal das contribuições** no restabelecimento ou majoração de alíquotas (CF, art. 195, § 6º, e art. 150, III, *c*).

#### Sujeito Passivo, Pagamento, Deduções e Transição
* **Contribuinte (Lei nº 10.336/2001, art. 2º; Decreto nº 6.759/2009, art. 300):** o **importador** (**pessoa física ou jurídica**), bem como, no mercado interno, o **produtor** e o **formulador**.
* **Responsável solidário (art. 301; Lei nº 10.336/2001, arts. 11 e 12):** o **adquirente** de mercadoria estrangeira na importação realizada por sua **conta e ordem** por intermédio de PJ importadora (respondendo também conjunta ou isoladamente pelas infrações).
* **Pagamento (art. 304; Lei nº 10.336/2001, art. 6º):** na importação, **na data do registro da DI** (no mercado interno, apuração mensal com pagamento até o último dia útil da primeira quinzena do mês subsequente).
* **Dedução e transição:** o valor pago na importação pode ser deduzido da CIDE devida na comercialização interna (art. 7º) e, até **31/12/2026**, nos limites legais do art. 8º, do PIS/Pasep e da Cofins devidos na comercialização interna. **A CIDE-Combustíveis NÃO foi extinta pela Reforma Tributária**, revogando-se em **1º/01/2027** apenas seus arts. 8º e 14 relativos a PIS/Cofins (LC nº 214/2025, art. 542, XV).

#### Destinação Constitucional e Legal dos Recursos
Pelo **art. 177, § 4º, II, da CF/1988** e pelo **art. 1º, § 1º, da Lei nº 10.336/2001** (incluindo a repartição de **29%** aos Estados/DF e, destes, **25%** aos Municípios para infraestrutura de transportes — CF, art. 159, III e § 4º; Lei nº 10.336/2001, arts. 1º-A e 1º-B):
* **I —** pagamento de subsídios a preços ou transporte de álcool combustível, gás natural e seus derivados e derivados de petróleo;
* **II —** financiamento de projetos ambientais relacionados com a indústria do petróleo e do gás;
* **III —** financiamento de programas de infraestrutura de transportes (fixa ou rodante, incluída renovação de frota — art. 1º-A, § 16);
* **IV —** financiamento temporário do auxílio-gás às famílias de baixa renda (incluído pela Lei nº 14.237, de `19/11/2021`, com vigência de 5 anos);
* *(Regra futura — vacatio legis:* a **Lei nº 15.432, de 13/06/2026**, publicada no DOU de `14/06/2026`, acrescentou o inciso V para subsídios a tarifas de transporte público coletivo de passageiros, mas com vigência diferida em **1 ano**, produzindo efeitos apenas em **junho de 2027** — art. 44).*

#### Isenções
* **Evento esportivo oficial (Decreto nº 6.759/2009, art. 305; Lei nº 11.488/2007, art. 38, II):** combustíveis dos tipos e em quantidades normalmente consumidos em evento esportivo oficial realizado no País, atendidos os requisitos dos arts. 183 a 185;
* **Venda a Empresa Comercial Exportadora (*Trading* — Lei nº 10.336/2001, art. 10):** isenção na venda no mercado interno a *trading* (definida pela ANP) **com o fim específico de exportação**; se não exportar em **180 dias** da aquisição (ou alterar a destinação), a comercial exportadora fica obrigada a recolher a CIDE com multa de mora e juros Selic;
* **Nafta petroquímica (regulamento / RFB):** destinada à elaboração, por central petroquímica, de produtos petroquímicos não sujeitos à CIDE, nos termos da ANP (presumindo-se destinada à gasolina se não comprovado o uso).

---

### Taxa de Utilização do Siscomex (Lei nº 9.716/1998, art. 3º; Decreto nº 6.759/2009, art. 306)

Tributo da espécie **taxa** (exercício do poder de polícia / utilização do sistema informatizado de controle aduaneiro), administrado pela **RFB**, vinculado ao **FUNDAF** (Lei nº 9.716/1998, art. 3º, § 4º) e sujeito subsidiariamente às normas do **Imposto de Importação** (§ 3º). É devido no **momento do registro da Declaração de Importação (DI)** (ou **Duimp**), independentemente da existência de imposto a pagar, mediante débito automático em conta:

| Parâmetro | Valores Históricos na Lei / texto não atualizado do art. 306 do RA (1998) | Valores Vigentes (Portaria ME nº 4.131/2021 e IN RFB nº 2.024/2021, desde 01/06/2021) |
| :--- | :--- | :--- |
| **Por Declaração (DI / Duimp)** | R\\$ 30,00 | **R\\$ 115,67** |
| **Por Adição de Mercadorias** | R\\$ 10,00 (observado limite da RFB) | **R\\$ 38,56** até a 2ª adição, com escala regressiva por faixas (3ª–5ª: R\\$ 30,85; 6ª–10ª: R\\$ 23,14; 11ª–20ª: R\\$ 15,42; 21ª–50ª: R\\$ 7,71; a partir da 51ª: **R\\$ 3,86**). |

* **Entendimento vinculante do STF sobre o reajuste infralegal (`RE 1.258.934` — Tema 1.085 da Repercussão Geral, trânsito em julgado em 2020):** embora o art. 3º, § 2º, da Lei nº 9.716/1998 previsse reajuste anual por ato ministerial conforme a variação de custos e investimentos no Siscomex, o STF fixou que a **delegação legislativa sem balizas mínimas/máximas não autoriza majoração excessiva por portaria** (julgando inconstitucional o aumento superior a 500% da antiga Portaria MF nº 257/2011, que cobrava R\\$ 185,00 + R\\$ 29,50), mas **não invalida a taxa** nem impede que o Poder Executivo **atualize monetariamente** os valores legais em percentual **não superior aos índices oficiais de correção monetária** (razão pela qual a Portaria ME nº 4.131/2021 recompôs os valores pelo IPCA de dez./1998 a fev./2021)."""

sec06_callouts = [
    {
        "type": "warning",
        "title": "Substituição Tributária na Importação de Cigarros (Atacadistas e Varejistas)",
        "text": "O importador de cigarros acumula a condição de contribuinte próprio e de contribuinte substituto tanto dos comerciantes **varejistas** (Lei nº 9.532/1997, art. 53) quanto dos **atacadistas** (Lei nº 10.865/2004, art. 29), pagando no registro da DI sem prejuízo do PIS/Cofins-Importação normal (art. 297).",
    },
    {
        "type": "info",
        "title": "CIDE-Combustíveis (Noventena Mantida) e Taxa Siscomex (Tema 1.085/STF)",
        "text": "Na CIDE-Combustíveis, a redução ou o restabelecimento de alíquotas pelo Executivo excepciona a legalidade estrita e a anterioridade **anual**, mas **respeita a noventena (90 dias)** no restabelecimento/aumento (CF, arts. 177, § 4º, I, 'b', e 195, § 6º). Na Taxa Siscomex, o Executivo só pode atualizar valores até o limite de índices oficiais de correção monetária (STF, Tema 1.085; R$ 115,67 por DI + até R$ 38,56 por adição).",
    },
]

proposals = []
for sid, md, callouts, mnemonics in [
    ("tributos-incidentes-no-comercio-exterior-sec-05", sec05_md, sec05_callouts, sec05_mnemonics),
    ("tributos-incidentes-no-comercio-exterior-sec-06", sec06_md, sec06_callouts, []),
]:
    orig = orig_by_id[sid]
    proposals.append(
        {
            "section_id": orig["section_id"],
            "content_unit_id": orig["content_unit_id"],
            "stable_key": orig["stable_key"],
            "topic_id": orig["topic_id"],
            "title": orig["title"],
            "sort_order": orig["sort_order"],
            "content_markdown": md,
            "callouts": callouts,
            "mnemonics": mnemonics,
            "flashcards": orig["flashcards"],
            "mermaid_mindmap": orig["mermaid_mindmap"],
        }
    )

# Sanity check: validate math vs escaped $ in content_markdown and plain $ in callouts
allowed_inline_math = {"$\\text{m}^3$", "$\\text{t}$"}
for p in proposals:
    md_scan = p["content_markdown"]
    for expr in sorted(allowed_inline_math, key=len, reverse=True):
        md_scan = md_scan.replace(expr, "MATH_OK")
    for idx, ch in enumerate(md_scan):
        if ch == "$":
            assert idx > 0 and md_scan[idx - 1] == "\\", (
                f"Unescaped $ in {p['section_id']} near: {md_scan[max(0, idx - 30):idx + 30]}"
            )
    for c in p["callouts"]:
        txt = c["text"]
        assert "\\$" not in txt, f"Do not escape $ in callout (no remarkMath in CalloutBlock): {txt}"

(batch_dir / "proposta.json").write_text(json.dumps(proposals, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

fontes = {
    "checked_on": "2026-11-28",
    "sources": [
        {
            "url": "https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html",
            "http_status": 200,
            "use": "CF/1988 e ADCT atualizados até 2026 (incluindo EC nº 132/2023): arts. 149, § 2º, I a III, 150, I e III, 'b' e 'c', 159, III e § 4º, 177, § 4º, I, 'a' e 'b', e II (CIDE-Combustíveis: alíquota reduzida/restabelecida pelo Executivo com afastamento apenas da anterioridade anual do art. 150, III, 'b', mantida a noventena), 195, IV, § 6º e § 7º, e ADCT arts. 125 e 126 (vigência plena de PIS/Cofins em 2026 e extinção/substituição pela CBS a partir de 1º/01/2027).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/decret/2009/decreto-6759-5-fevereiro-2009-585997-normaatualizada-pe.html",
            "http_status": 200,
            "use": "Decreto nº 6.759/2009 atualizado (Regulamento Aduaneiro): Livro III, Títulos II a V (arts. 250 a 306 — PIS/Pasep-Importação e Cofins-Importação, regimes de suspensão e alíquota zero, PIS/Cofins na importação de cigarros, CIDE-Combustíveis e Taxa de Utilização do Siscomex), além dos arts. 373, 374 e 689, XXI.",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2004/lei-10865-30-abril-2004-531830-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 10.865, de 30/04/2004 atualizada até 2026 (incluindo Leis nº 12.715/2012, nº 12.865/2013, nº 13.137/2015, nº 14.973/2024 e LC nº 228/2026): arts. 1º a 15 (incidência em bens e serviços, não incidência no art. 2º, X, fatos geradores materiais e temporais nos arts. 3º e 4º, contribuintes e responsáveis solidários nos arts. 5º e 6º, base de cálculo no art. 7º, I e II, alíquotas no art. 8º e adicional de 0,6% da Cofins-Importação em 2026 no § 21-A, II, isenções no art. 9º, pagamento no art. 13, ZFM nos arts. 14 e 14-A e créditos no art. 15), art. 29 (extensão da substituição tributária de cigarros ao comerciante atacadista) e art. 40 (patamar de 50% para PJ preponderantemente exportadora).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2005/lei-11196-21-novembro-2005-539221-norma-pl.html",
            "http_status": 200,
            "use": "Lei nº 11.196, de 21/11/2005 atualizada até a Lei nº 15.504, de 15/09/2026: arts. 1º a 11 (REPES com compromisso de exportação de 50% na redação da Lei nº 15.504/2026, abrangendo bens novos e serviços), arts. 11-A a 11-J (REDATA instituído pela Lei nº 15.504/2026, com efeitos para PIS/Cofins até 31/12/2026), arts. 12 a 16 (RECAP com patamar de 50% de exportação na redação da Lei nº 12.715/2012), art. 50 (suspensão de bens novos para ativo imobilizado na ZFM convertida em alíquota zero após 18 meses) e art. 62 (multiplicadores de 291,69% e 3,42 para cigarros).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2026/lei-15504-15-setembro-2026-799925-publicacaooriginal-181334-pl.html",
            "http_status": 200,
            "use": "Lei nº 15.504, de 15/09/2026: altera os arts. 1º e 2º da Lei nº 11.196/2005 (compromisso de exportação do REPES em 50%, excetuados serviços de datacenter) e institui o REDATA (arts. 11-A a 11-J).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2007/lei-11484-31-maio-2007-554798-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 11.484, de 31/05/2007 atualizada até as Leis nº 14.968/2024 e nº 15.503, de 14/09/2026: arts. 1º a 11 (PADIS: alíquota zero de PIS/Cofins-Importação sobre máquinas, equipamentos, softwares e insumos para semicondutores, displays, células/painéis fotovoltaicos e acumuladores elétricos) e arts. 12 a 22 e 66 (comprovação da revogação integral do PATVD pela Lei nº 14.968/2024 desde 1º/01/2025, após exaurimento do prazo original em 2017).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2007/lei-11488-15-junho-2007-555352-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 11.488, de 15/06/2007 atualizada até as Leis nº 15.269/2025 e nº 15.506, de 16/09/2026: arts. 1º a 5º (REIDI: suspensão na importação de máquinas/equipamentos novos, materiais de construção e serviços para obras de infraestrutura em transportes, portos, energia/armazenamento, saneamento, irrigação e mineração crítica/estratégica) e art. 38, II (isenção da CIDE-Combustíveis em evento esportivo oficial).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/1997/lei-9532-10-dezembro-1997-372088-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 9.532, de 10/12/1997 atualizada: arts. 53 e 54 (importador de cigarros como contribuinte e substituto tributário, cálculo pelas mesmas normas dos fabricantes nacionais e pagamento na data do registro da DI no Siscomex).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/medpro/2001/medidaprovisoria-2158-35-24-agosto-2001-390566-normaatualizada-pe.html",
            "http_status": 200,
            "use": "Medida Provisória nº 2.158-35, de 24/08/2001 atualizada: arts. 77 a 81 (importação por conta e ordem de terceiro e aplicação ao adquirente PJ das normas de incidência de PIS/Cofins sobre a receita bruta do importador).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2002/lei-10637-30-dezembro-2002-491384-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 10.637, de 30/12/2002 atualizada: art. 27 (presunção de importação por conta e ordem quando utilizados recursos de terceiro).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2006/lei-11281-20-fevereiro-2006-541135-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 11.281, de 20/02/2006 atualizada: art. 11, caput e § 2º (presunção de importação por conta e ordem de terceiro quando a operação por encomenda for realizada em desacordo com os requisitos da RFB).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2001/lei-10336-19-dezembro-2001-428889-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 10.336, de 19/12/2001 atualizada (CIDE-Combustíveis): arts. 1º a 14 (destinações constitucionais/legais e repartição nos arts. 1º, 1º-A e 1º-B; contribuintes PF/PJ no art. 2º; fatos geradores e não incidência na exportação no art. 3º; base de cálculo por unidade de medida — m³ e tonelada — nos arts. 4º e 5º; pagamento no registro da DI no art. 6º; deduções nos arts. 7º e 8º; redução/restabelecimento pelo Executivo no art. 9º; isenção na venda com fim específico de exportação a comercial exportadora e prazo de 180 dias no art. 10; e solidariedade na conta e ordem nos arts. 11 e 12).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/2026/lei-15432-13-junho-2026-799355-publicacaooriginal-179916-pl.html",
            "http_status": 200,
            "use": "Lei nº 15.432, de 13/06/2026 (DOU Extra-D de 14/06/2026): arts. 41 e 44 — inclui o inciso V no § 1º do art. 1º da Lei nº 10.336/2001 (subsídio tarifário ao transporte público coletivo), mas com vacatio legis de 1 ano, entrando em vigor apenas em junho de 2027.",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/lei/1998/lei-9716-26-novembro-1998-372325-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei nº 9.716, de 26/11/1998 atualizada: art. 3º, caput e §§ 1º a 4º (instituição da Taxa de Utilização do Siscomex, valores legais originais de 1998 de R$ 30,00 e R$ 10,00, delegação de reajuste anual, aplicação das normas do II e vinculação ao FUNDAF).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei Complementar nº 214, de 16/01/2025 (atualizada pela LC nº 227/2026): arts. 542 (incisos VI, XII, XV, XXIII, XXXIV, XXXVII e XXXVIII) e 544 — comprova que PIS/Cofins-Importação, regime de cigarros e regimes especiais de PIS/Cofins permanecem vigentes em 2026 e só são revogados em 1º/01/2027, enquanto a CIDE-Combustíveis permanece vigente (revogando-se apenas os arts. 8º e 14 sobre deduções de PIS/Cofins).",
        },
        {
            "url": "https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-normaatualizada-pl.html",
            "http_status": 200,
            "use": "Lei Complementar nº 227, de 13/01/2026: art. 176 (alterou apenas os arts. 31 e 32 do DL nº 37/1966 quanto ao II, mantendo inalterados os arts. 5º e 6º da Lei nº 10.865/2004 e o art. 11 da Lei nº 10.336/2001).",
        },
        {
            "url": "https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=2549049&numeroProcesso=559937&classeProcesso=RE&numeroTema=1",
            "http_status": 200,
            "use": "Supremo Tribunal Federal — Tema 1 da Repercussão Geral (Leading Case RE 559.937, trânsito em julgado em 24/10/2014): inconstitucionalidade da parte do art. 7º, I, da Lei nº 10.865/2004 que acrescia ao valor aduaneiro o ICMS incidente no desembaraço aduaneiro e o valor das próprias contribuições.",
        },
        {
            "url": "https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=2585258&numeroProcesso=574706&classeProcesso=RE&numeroTema=69",
            "http_status": 200,
            "use": "Supremo Tribunal Federal — Tema 69 da Repercussão Geral (Leading Case RE 574.706, trânsito em julgado em 09/09/2021): exclusão do ICMS da base de cálculo do PIS e da Cofins internos (art. 195, I, 'b', da CF), distinguido do Tema 1 específico da importação.",
        },
        {
            "url": "https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=5862288&numeroProcesso=1258934&classeProcesso=RE&numeroTema=1085",
            "http_status": 200,
            "use": "Supremo Tribunal Federal — Tema 1.085 da Repercussão Geral (Leading Case RE 1.258.934, trânsito em julgado em novembro de 2020): inconstitucionalidade da majoração excessiva da Taxa Siscomex por ato infralegal (Portaria MF nº 257/2011), preservada a validade do tributo e admitida a atualização monetária pelo Poder Executivo até o limite dos índices oficiais de correção monetária.",
        },
        {
            "url": "https://www.gov.br/siscomex/pt-br/informacoes/cobrancas-incidentes-em-comercio-exterior/custos-relativos-as-operacoes-de-importacao.xlsx/@@download/file",
            "http_status": 200,
            "use": "Portal Único Siscomex (MDIC/RFB — gov.br): tabela oficial de Cobranças Incidentes nas Operações de Importação confirmando os valores vigentes da Taxa de Utilização do Siscomex pela Portaria ME nº 4.131/2021 e IN RFB nº 2.024/2021 (R$ 115,67 por DI acrescidos de R$ 38,56 pela primeira adição até R$ 3,86 a partir da 51ª adição).",
        },
        {
            "url": "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/tributos/cide",
            "http_status": 200,
            "use": "Receita Federal do Brasil — Orientação Tributária oficial sobre a CIDE-Combustíveis: fatos geradores, contribuintes, base por unidade de medida, deduções, alíquotas reduzidas em decreto e isenções (comercial exportadora em 180 dias e nafta petroquímica).",
        },
    ],
    "limits": [
        "As páginas diretas de www.planalto.gov.br, do SIJUT2 dinâmico (normas.receita.fazenda.gov.br), do DOU em in.gov.br (HTTP 404 para URL direta estática) e de scon.stj.jus.br (bloqueio WAF 'Request Rejected') não foram lidas como HTML estático isolado; todas as normas legais, constitucionais e teses de Repercussão Geral utilizadas no texto foram integralmente conferidas em páginas oficiais HTTP 200 da Câmara dos Deputados, do STF (Temas 1, 69 e 1.085) e de gov.br (RFB e Portal Único Siscomex).",
    ],
}
(batch_dir / "fontes.json").write_text(json.dumps(fontes, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

achados = {
    "checked_on": "2026-11-28",
    "scope": [
        "tributos-incidentes-no-comercio-exterior-sec-05",
        "tributos-incidentes-no-comercio-exterior-sec-06",
    ],
    "sections": [
        {
            "section_id": "tributos-incidentes-no-comercio-exterior-sec-05",
            "title": "PIS-Importação e Cofins-Importação",
            "disposition": "corrigida_e_publicada",
            "findings": [
                {
                    "id": "F05-01",
                    "component": "content_markdown (Fato Gerador)",
                    "excerpt": "consiste na entrada de bens estrangeiros ou de serviços estrangeiros no território aduaneiro, de forma equivalente ao Imposto de Importação (II)",
                    "verdict": "confirmado",
                    "source": "Lei nº 10.865/2004, arts. 1º, § 1º, 2º, X, 3º, I e II, e 4º, I a IV; Decreto nº 6.759/2009, arts. 251 e 252 (https://www2.camara.leg.br/legin/fed/lei/2004/lei-10865-30-abril-2004-531830-normaatualizada-pl.html — conferido em 28/11/2026)",
                    "correction": "Separados os fatos geradores materiais e temporais de bens estrangeiros (entrada no território nacional / registro da DI para consumo, lançamento no extravio com quebra a granel cobrada apenas sobre o excedente a 1%, e vencimento de permanência se iniciado o despacho antes do perdimento) e de serviços (pagamento, crédito, entrega, emprego ou remessa a residente/domiciliado no exterior), explicitando a não incidência do art. 2º, X, sobre frete/serviços já computados no valor aduaneiro e a regra da admissão temporária econômica (arts. 373–374)."
                },
                {
                    "id": "F05-02",
                    "component": "content_markdown (Base de Cálculo e Alíquotas) + callout[0]",
                    "excerpt": "Conforme decisão do Supremo Tribunal Federal (STF) no RE 574.706, o ICMS não compõe a base de cálculo para fins de incidência do PIS e da Cofins.",
                    "verdict": "confirmado",
                    "source": "STF — Tema 1 / RE 559.937 (https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=2549049&numeroProcesso=559937&classeProcesso=RE&numeroTema=1) vs. Tema 69 / RE 574.706; Lei nº 10.865/2004, arts. 7º, I e II, 8º, I, II e §§ 21 e 21-A, e 15 (conferidos em 28/11/2026)",
                    "correction": "Corrigido no texto e no Callout 1 o precedente específico da importação de bens: STF RE 559.937 (Tema 1), que declarou inconstitucional somar ao valor aduaneiro o ICMS do desembaraço e as próprias contribuições (Lei nº 12.865/2013, alertando para o texto defasado do art. 253 do RA) e distinguindo-o do RE 574.706 (Tema 69, PIS/Cofins internos). Adicionada tabela com a base e as alíquotas de bens (VA; 2,1% e 9,65% + adicional Cofins de 0,6% em 2026 sem crédito) e de serviços (valor acrescido de ISS e das próprias contribuições; 1,65% e 7,6%), além dos créditos da não cumulatividade (art. 15)."
                },
                {
                    "id": "F05-03",
                    "component": "content_markdown (Contribuinte e Responsável Solidário)",
                    "excerpt": "São contribuintes... de forma equivalente ao Imposto de Importação (II) / 5. O Operador de Transporte Multimodal; 6. O adquirente...",
                    "verdict": "confirmado",
                    "source": "Lei nº 10.865/2004, arts. 5º e 6º; LC nº 227/2026, art. 176 (https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-normaatualizada-pl.html — conferido em 28/11/2026)",
                    "correction": "Incluídos os contribuintes da importação de serviços (contratante e beneficiário — art. 5º, II e III), qualquer subcontratado do transporte multimodal (art. 6º, V) e nota comparativa essencial de 2026 esclarecendo que no PIS/Cofins-Importação o adquirente por conta e ordem continua qualificado em lei específica como responsável solidário (art. 6º, I, da Lei nº 10.865/2004), diferentemente da alteração promovida pela LC nº 227/2026 no DL nº 37/1966 para o II."
                },
                {
                    "id": "F05-04",
                    "component": "content_markdown (Suspensão e Alíquota Zero) + mnemonics[0..1]",
                    "excerpt": "Trata da importação de bens novos, realizada diretamente pelo beneficiário, para fins de incorporação ao seu ativo imobilizado... Alíquota 0%: PATVD / PADIS",
                    "verdict": "confirmado",
                    "source": "Lei nº 11.196/2005 atualizada pela Lei nº 15.504, de 15/09/2026 (arts. 1º–16 e 50); Lei nº 11.488/2007 atualizada pelas Leis nº 15.269/2025 e nº 15.506, de 16/09/2026 (arts. 1º–5º); Lei nº 11.484/2007 atualizada pelas Leis nº 14.968/2024 e nº 15.503/2026 (arts. 1º–22 e 66); EC nº 132/2023 e LC nº 214/2025, art. 542 (conferidos em 28/11/2026)",
                    "correction": "Desfeita a generalização restritiva apenas a 'bens novos para ativo imobilizado': explicitados serviços no REPES/REIDI, materiais de construção e novos setores no REIDI (armazenamento de energia e mineração crítica — Leis nº 15.269/2025 e nº 15.506/2026), insumos e ativo na ZFM, insumos/softwares/conta e ordem e escopo ampliado no PADIS (fotovoltaicos e acumuladores elétricos), patamar vigente de 50% de exportação no REPES (Lei nº 15.504/2026) e no RECAP (Lei nº 12.715/2012), criação do REDATA pela Lei nº 15.504/2026, revogação expressa do PATVD pela Lei nº 14.968/2024 desde 01/01/2025 e transição constitucional para a CBS em 01/01/2027 (preservadas as chaves dos dois mnemônicos com ajuste de precisão nos textos auxiliares)."
                }
            ]
        },
        {
            "section_id": "tributos-incidentes-no-comercio-exterior-sec-06",
            "title": "PIS e Cofins na Importação de Cigarro",
            "disposition": "corrigida_e_publicada",
            "findings": [
                {
                    "id": "F06-01",
                    "component": "content_markdown (Escopo + Cigarros + Conta e Ordem) + callout[0]",
                    "excerpt": "contribuinte substituto dos comerciantes varejistas / ¹ Presume-se por conta e ordem de terceiro a operação de comércio exterior realizada mediante a utilização de recursos deste.",
                    "verdict": "confirmado",
                    "source": "Decreto nº 6.759/2009, arts. 293 a 297; Lei nº 9.532/1997, arts. 53 e 54; Lei nº 10.865/2004, art. 29; Lei nº 11.196/2005, art. 62; MP nº 2.158-35/2001, art. 81; Lei nº 10.637/2002, art. 27; Lei nº 11.281/2006, art. 11, § 2º (conferidos em 28/11/2026)",
                    "correction": "Adicionada nota introdutória esclarecendo o escopo tríplice da seção (Títulos III, IV e V do Livro III do RA, preservado o título cadastrado); incluído no texto e no Callout 1 o alcance legal da substituição tributária também aos comerciantes atacadistas (Lei nº 10.865/2004, art. 29) e a cumulatividade com o PIS/Cofins-Importação (art. 297); e completada a dupla presunção legal de conta e ordem (uso de recursos de terceiro OU descumprimento dos requisitos da importação por encomenda — art. 296, parágrafo único)."
                },
                {
                    "id": "F06-02",
                    "component": "content_markdown (CIDE-Combustíveis) + callout[1]",
                    "excerpt": "Base de Cálculo: Corresponde à unidade de medida estabelecida, equivalente ao metro cúbico ($m^3$). / valor fixo em $R\\$/m^3$ / exceção aos princípios da legalidade e da anterioridade / Produto vendido a uma empresa comercial exportadora",
                    "verdict": "confirmado",
                    "source": "CF/1988, arts. 149, § 2º, I, 150, III, 'b' e 'c', 159, III, 177, § 4º, I, 'b', e II, e 195, § 6º; Lei nº 10.336/2001, arts. 1º a 12; Lei nº 15.432, de 13/06/2026, arts. 41 e 44; LC nº 214/2025, art. 542, XV; Decreto nº 6.759/2009, arts. 298 a 305 (conferidos em 28/11/2026)",
                    "correction": "Corrigida a base de cálculo e a expressão de alíquota específica para contemplar tanto metro cúbico (m³ — gasolinas, diesel, querosenes e álcool) quanto tonelada (t — óleos combustíveis e GLP), eliminando a formatação itálica quebrada de '$R\\$/m^3$'; precisado no texto e no Callout 2 que o art. 177, § 4º, I, 'b', da CF afasta apenas a anterioridade anual, permanecendo exigível a anterioridade nonagesimal (90 dias) no restabelecimento/majoração; detalhadas a imunidade na exportação, a dedução, a manutenção da CIDE após a Reforma Tributária, o auxílio-gás (Lei nº 14.237/2021), a vacatio legis de 1 ano da Lei nº 15.432/2026 (junho de 2027) e o requisito de 'fim específico de exportação' em até 180 dias nas vendas a comercial exportadora."
                },
                {
                    "id": "F06-03",
                    "component": "content_markdown (Taxa de Utilização do Siscomex) + callout[1]",
                    "excerpt": "R$ 30,00 por DI; R$ 10,00 por adição de DI... Os referidos valores poderão sofrer reajuste anual, mediante ato do Ministro da Fazenda, em conformidade com a variação dos custos operacionais e dos investimentos realizados no Siscomex.",
                    "verdict": "confirmado",
                    "source": "Lei nº 9.716/1998, art. 3º; Decreto nº 6.759/2009, art. 306; STF — Tema 1.085 / RE 1.258.934 (https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=5862288&numeroProcesso=1258934&classeProcesso=RE&numeroTema=1085); Portal Único Siscomex — Cobranças na Importação / Portaria ME nº 4.131/2021 e IN RFB nº 2.024/2021 (conferidos em 28/11/2026)",
                    "correction": "Contextualizados em tabela comparativa os valores históricos originais de 1998 (R$ 30,00 e R$ 10,00 ainda impressos no art. 306 do RA) e os valores vigentes desde 01/06/2021 pela Portaria ME nº 4.131/2021 e IN RFB nº 2.024/2021 (R$ 115,67 por DI/Duimp + R$ 38,56 até a 2ª adição, com tabela regressiva até R$ 3,86 a partir da 51ª adição), explicando a tese vinculante do STF no Tema 1.085 (RE 1.258.934: invalidade da majoração excessiva por portaria a partir de delegação sem balizas, mas validade da taxa e da atualização monetária oficial pelo Executivo) e a vinculação ao FUNDAF."
                }
            ]
        }
    ]
}
(batch_dir / "achados-verificados.json").write_text(json.dumps(achados, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

print("PROPOSTA, FONTES & ACHADOS GENERATED:", [p["section_id"] for p in proposals])
