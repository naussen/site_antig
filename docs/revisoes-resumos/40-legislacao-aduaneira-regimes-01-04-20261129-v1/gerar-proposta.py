import json
from pathlib import Path

folder = Path(__file__).resolve().parent
scratch = Path(r"C:\Users\Naussen\.gemini\antigravity\brain\0854c539-b3e1-4baa-b28f-49e15bad6dd2\scratch")
live = json.loads((scratch / "regimes_01_04_live.json").read_text(encoding="utf-8"))
by_id = {s["section_id"]: s for s in live["targets"]}

sec01_md = r"""### Regime Aduaneiro Comum (RAC)

Aplica-se às mercadorias que ingressam no território nacional (ou dele saem) com **ânimo de definitividade**, incorporando-se à economia nacional na importação mediante nacionalização (`Decreto-Lei nº 37/1966, art. 44`; `Decreto nº 6.759/2009 — Regulamento Aduaneiro, arts. 542 e 571`). Em regra, exige o recolhimento integral dos tributos incidentes, ressalvadas as hipóteses constitucionais de imunidade e as hipóteses legais de isenção, não incidência ou alíquota zero, submetendo-se ao **despacho para consumo** pelo importador ou representante autorizado.

### Regimes Aduaneiros Especiais (RAE)

Amparam operações em que o ingresso ou a saída ocorre, em regra, **sem ânimo de definitividade** ou sob vinculação econômica específica (transporte sob controle aduaneiro, permanência temporária, entrepostagem ou industrialização voltada à exportação). Como regra geral, operam com **suspensão total ou parcial da exigibilidade das obrigações fiscais** sob condição resolutiva e submetem-se ao **despacho para admissão no regime** — constituindo o **Drawback** (modalidades suspensão e isenção) exceção clássica na importação por processar-se mediante **despacho para consumo** (`Declaração de Importação — DI` / `Duimp`).

* **Condição relativa ao AFRMM (`RA, art. 309`):** a aplicação dos regimes aduaneiros especiais na importação aquaviária condiciona-se à informação, inclusive eletrônica, da suspensão ou isenção do **Adicional ao Frete para a Renovação da Marinha Mercante (AFRMM)** pelo órgão competente, salvo nos casos legais de não incidência (`Leis nº 11.033/2004, art. 18`, e `nº 11.482/2007, art. 11`).

#### Prazos Gerais dos Regimes de Suspensão

Nos termos do `art. 307` do Decreto nº 6.759/2009 (`DL nº 37/1966, art. 71`), o prazo de suspensão do pagamento das obrigações fiscais na importação observa a seguinte gradação:

* **Até 1 ano:** prazo inicial padrão;
* **Prorrogação até 5 anos no total:** a juízo da autoridade aduaneira;
* **Superior a 5 anos:** admitido apenas em **caráter excepcional**, em casos devidamente justificados, observada a regulamentação do Ministério da Fazenda (`RA, art. 307, § 1º`);
* **Contrato de relevante interesse nacional (`RA, art. 307, §§ 2º e 3º`):** quando a mercadoria estiver vinculada a **contrato de prestação de serviço por prazo certo, de relevante interesse nacional**, o prazo do regime será o **previsto no contrato, prorrogável na mesma medida deste**, **prevalecendo** sobre os limites de **1 ano**, de **5 anos** e dos dispositivos específicos de cada regime.

### Regimes Aduaneiros Aplicados em Áreas Especiais

Operam em áreas delimitadas para fomento regional ou exportador — como a **Zona Franca de Manaus (ZFM)**, as **Áreas de Livre Comércio (ALC)** e as **Zonas de Processamento de Exportação (ZPE)** — segundo a lógica de despacho aplicável à operação:

* **Ingresso incentivado na área especial (isenção ou suspensão):** submete-se ao **despacho para admissão**;
* **Ingresso sem benefício específico da área:** submete-se ao **despacho para consumo**;
* **Saída da área incentivada para o restante do território nacional:** submete-se aos procedimentos de **internação**, observada a legislação própria de cada área.

### Termo de Responsabilidade, Garantias e Exigência do Crédito

Ressalvadas exceções regulamentares (como no Entreposto Industrial sob Controle Informatizado), as obrigações fiscais suspensas nos RAE são constituídas em **Termo de Responsabilidade (TR)** firmado pelo beneficiário (`RA, arts. 308 e 758`), que constitui **título representativo de direito líquido e certo da Fazenda Nacional** quanto às obrigações fiscais nele consignadas (`RA, art. 760`).

* **Exclusão das multas (`RA, art. 758, § 2º`):** as **multas por eventual descumprimento** do compromisso **não integram** o crédito tributário constituído no Termo de Responsabilidade (não ficam suspensas como tributo).
* **Modalidades de garantia (`RA, art. 759, caput e parágrafo único`):** pode ser exigida garantia real ou pessoal sob a forma de **depósito em dinheiro**, **fiança idônea** ou **seguro aduaneiro** em favor da União, ressalvadas as hipóteses de **dispensa de garantia** previstas em ato normativo da RFB.

#### Descumprimento e Rito de Cobrança

No descumprimento do regime, o beneficiário sujeita-se ao pagamento dos tributos incidentes acrescidos de **juros de mora e multa (de mora ou de ofício)**, calculados a partir da **data do registro da declaração de admissão no regime ou do registro de exportação**, sem prejuízo de penalidades específicas (`RA, art. 311`). A cobrança distingue duas vias (`RA, arts. 761 a 766`):

1. **Cobrança do crédito já constituído no Termo de Responsabilidade (`RA, arts. 761 a 765`):**
   * Se o TR não tiver sido formalizado por quantia certa, o interessado é intimado a prestar informações complementares em **10 dias** para liquidação à vista do despacho (`art. 765, § 1º`).
   * A exigência é precedida de **intimação do responsável para manifestar-se em 10 dias** sobre o descumprimento total ou parcial (`art. 761, I`) e de **revisão do processo** para ratificação ou liquidação do crédito (`art. 761, II`).
   * Notificada a ratificação ou liquidação (ou decorridos os **10 dias** sem manifestação, `art. 762`), a exigência efetiva-se mediante:
     * **Conversão do depósito em renda da União:** **exclusivamente** quando a garantia tiver sido prestada mediante **depósito em dinheiro** (`art. 761, § 1º, I`); ou
     * **Intimação para pagamento no prazo de 30 dias:** nas hipóteses de **dispensa de garantia** ou de garantia prestada por **fiança idônea ou seguro aduaneiro** (`art. 761, § 1º, II`), intimando-se **também o fiador ou a seguradora** (`art. 761, § 2º`).
   * Não efetuado o pagamento no prazo legal, o Termo de Responsabilidade é encaminhado à **Procuradoria-Geral da Fazenda Nacional (PGFN)** para inscrição em Dívida Ativa e cobrança (`art. 763`).
2. **Lavratura de Auto de Infração por AFRFB (`RA, art. 766`):** exigências apuradas em procedimento posterior à apresentação do TR, decorrentes da **aplicação de penalidade** ou de **ajuste no cálculo de tributo devido**, são formalizadas em **Auto de Infração** lavrado privativamente por **Auditor-Fiscal da Receita Federal do Brasil (AFRFB)**, observado o rito do `Decreto nº 70.235/1972`.

### Transferência de Regime e Resíduos Economicamente Utilizáveis

* **Transferência entre regimes (`RA, arts. 310 e 314`):** é admitida a transferência de mercadoria de um RAE (ou regime aplicado em área especial) para outro, com ou sem substituição de beneficiário, observados os requisitos do novo regime e as restrições da RFB, sem reinício automático do teto legal quando vedado pela norma específica. Na substituição de beneficiário, a RFB pode fixar a **data da transferência da mercadoria** como termo inicial para cálculo de juros e multa de mora (`Lei nº 10.833/2003, art. 63, I`).
* **Destruição e resíduos (`RA, arts. 312 e 313`):** quando a destruição extinguir o regime, o **resíduo economicamente utilizável** deve ser **despachado para consumo** (tributado no estado em que se encontra, sem inclusão dos gastos internacionais de transporte/seguro do `art. 77`) ou **reexportado**. A mesma regra aplica-se às aparas, fragmentos e resíduos produtivos no aperfeiçoamento ativo, entreposto aduaneiro, Recof e depósito afiançado, podendo a RFB estendê-la a outros regimes.

---

### Trânsito Aduaneiro (TA)

O regime especial de **Trânsito Aduaneiro** permite o transporte de mercadoria, sob controle aduaneiro, de um ponto a outro do território aduaneiro, com **suspensão do pagamento de tributos** (`DL nº 37/1966, art. 73`; `RA, art. 315`; suspensão igualmente prevista para `IBS` e `CBS` no `art. 84` da `LC nº 214/2025`).

* **Vigência espacial e temporal (`RA, arts. 316 e 317`):** subsiste do **local de origem** (sob jurisdição da **unidade de origem**, onde se processa o despacho) ao **local de destino** (sob jurisdição da **unidade de destino**), desde o **desembaraço para trânsito aduaneiro** na origem até o momento em que a unidade de destino efetua a **conclusão do trânsito aduaneiro**.

| Modalidade (`RA, art. 318`) | Definição Legal | Beneficiários Específicos e Gerais (`RA, art. 321`) |
| :--- | :--- | :--- |
| **I — Trânsito de Entrada (Importação)** | Transporte de mercadoria procedente do exterior, do ponto de descarga no território aduaneiro até o ponto onde deva ocorrer outro despacho. | **Importador** (`I`); Depositário de recinto alfandegado (`V`); OTM, Transportador habilitado e Agente credenciado de unitização/desunitização (`VI`). |
| **II — Trânsito de Exportação** | Transporte de mercadoria nacional ou nacionalizada, verificada ou despachada para exportação, da origem ao destino, para embarque ou armazenamento em área alfandegada para posterior embarque. | **Exportador** (`II`); Depositário de recinto alfandegado (`V`); OTM, Transportador habilitado e Agente de unitização/desunitização (`VI`). |
| **III — Trânsito de Reexportação** | Transporte de mercadoria estrangeira despachada para reexportação, da origem ao destino, para embarque ou armazenamento em área alfandegada para posterior embarque. | **Exportador** (`II`); Depositário de recinto alfandegado (`V`); OTM, Transportador habilitado e Agente de unitização/desunitização (`VI`). |
| **IV — Trânsito Interno (ZS para ZS)** | Transporte de mercadoria estrangeira de um recinto alfandegado situado na Zona Secundária a outro. | **Depositante** (`III`); Depositário de recinto alfandegado (`V`); OTM, Transportador habilitado e Agente de unitização/desunitização (`VI`). |
| **V — Trânsito Internacional (Passagem)** | Passagem, pelo território aduaneiro, de mercadoria procedente do exterior e a ele destinada (exige declaração para trânsito no conhecimento, manifesto ou equivalente — `art. 326`). | **Representante no País** de importador/exportador estrangeiro (`IV`); OTM, Transportador habilitado e Agente de unitização/desunitização (`VI`). *(Vedado ao depositário — `Decreto nº 10.550/2020`).* |
| **VI — Veículo Internacional até a Descarga** | Transporte, pelo território aduaneiro, de mercadoria procedente do exterior, conduzida em veículo em viagem internacional até o ponto em que se verificar a descarga. | **Importador** (`I`); Depositário de recinto alfandegado (`V`); OTM, Transportador habilitado e Agente de unitização/desunitização (`VI`). |
| **VII — Veículo com Destino ao Exterior** | Transporte, pelo território aduaneiro, de mercadoria estrangeira, nacional ou nacionalizada, verificada ou despachada para reexportação ou exportação e conduzida em veículo com destino ao exterior. | **Exportador** (`II`); Depositário de recinto alfandegado (`V`); OTM, Transportador habilitado e Agente de unitização/desunitização (`VI`). |

#### Habilitação ao Transporte e Regras do Despacho

* **Habilitação prévia em caráter precário (`RA, arts. 322 a 324`):** outorgada pela RFB às empresas transportadoras (nas modalidades **V a VII**, exige-se também autorização para transporte internacional pelo órgão competente). São **dispensados da habilitação prévia** (`art. 323`):
  1. **Empresas públicas e sociedades de economia mista** que explorem serviços de transporte;
  2. **Demais beneficiários do regime**, quando, não sendo empresas transportadoras, utilizarem **veículo próprio**; e outros casos dispensados pela RFB.
* **Concessão, remoção interna e multimodalidade (`RA, arts. 325 a 336`):**
  * **Mesma Zona Primária (`art. 325, § 2º`):** independe de despacho para trânsito a remoção de mercadorias de uma área ou recinto para outro situado na **mesma Zona Primária**, sem prejuízo de controles especiais da RFB.
  * **Transporte multimodal (`art. 325, § 3º`; `Lei nº 9.611/1998, art. 27`):** quando o desembaraço não ocorrer nos pontos de entrada ou saída do País, a concessão vale para **todos os percursos** no território aduaneiro, independentemente de novas concessões.
  * **Providências na concessão e desembaraço (`arts. 329, 333 e 334`):** a autoridade aduaneira estabelece a **rota** (admitida rota alternativa proposta pelo beneficiário; na via rodoviária, preferem-se vias principais e percurso mais direto), fixa os **prazos** de execução e comprovação de chegada, e adota **cautelas fiscais** — **lacração/dispositivos de segurança** (ressarcidos pelo interessado) e, apenas em casos especiais, **acompanhamento fiscal** — completando-se o despacho na origem com o **desembaraço para trânsito**.
  * **Operações especiais no curso do trânsito (`art. 335, parágrafo único`):** **transbordo** (transferência *direta* de mercadoria de um veículo para outro), **baldeação** (mercadoria *descarregada* de um veículo e posteriormente carregada em outro) e **redestinação** (reexpedição para o destino certo).

#### Garantias, Avaria/Extravio e Conclusão

* **Termo de Responsabilidade e transportador (`RA, arts. 337 a 339`):** firmado na data do registro da declaração de trânsito, com garantia exigível salvo dispensa normativa da RFB. Não apresentada a mercadoria no destino e prazo fixados, o transportador sujeita-se às obrigações do TR — calculando-se os tributos vigentes **na data da assinatura do Termo de Responsabilidade**, com acréscimos legais (`art. 339, § 2º`) — e às penalidades cabíveis.
* **Interrupção, avaria e extravio (`RA, arts. 340 a 342 e 345`, redação do `Decreto nº 8.010/2013`):** ocorrido evento extraordinário, avaria/extravio, impedimento ou rompimento de lacre, o transportador deve comunicar **imediatamente** a unidade aduaneira jurisdicionante do local onde estiver o veículo (`art. 340, parágrafo único`), podendo a fiscalização também interromper o trânsito (inclusive de passagem) por denúncia, suspeita ou conveniência (`arts. 341 e 342`). Constatada avaria ou extravio:
  1. **No local de origem (`art. 345, caput`):** a autoridade poderá, não havendo inconveniente, permitir o trânsito da mercadoria avariada ou da partida com extravio, após determinar a quantidade extraviada (`art. 660`);
  2. **No percurso (`art. 345, § 1º`):** após comunicada, poderá autorizar o prosseguimento até o local de destino, adotadas as cautelas fiscais cabíveis;
  3. **Em qualquer caso (`art. 345, § 2º`):** seja na origem ou no percurso, poderá ser autorizado o início ou prosseguimento do trânsito, **dispensado o lançamento de ofício do `art. 660`**, se o beneficiário **assumir espontaneamente o pagamento** dos créditos decorrentes do extravio.
* **Conclusão e baixa (`RA, arts. 343, 344 e 352`):** a unidade de destino examina documentos, veículo, dispositivos de segurança e integridade da carga (admitida conclusão automática disciplinada pela RFB, `art. 343, § 4º`). A **conclusão do trânsito pela unidade de destino** promove a **baixa do Termo de Responsabilidade** na unidade de origem (`art. 344`). As regras do capítulo **não se aplicam às remessas postais internacionais**, sujeitas a normas próprias (`art. 352`)."""

sec01_callouts = [
    {
        "type": "warning",
        "title": "Exceção ao Despacho de Admissão nos RAE",
        "text": "Os Regimes Aduaneiros Especiais submetem-se, em regra, ao despacho para admissão. O Drawback (nas modalidades suspensão e isenção) é a exceção clássica na importação, pois processa-se mediante despacho para consumo.",
    },
    {
        "type": "warning",
        "title": "Termo de Responsabilidade e Execução da Garantia",
        "text": "As multas por descumprimento não integram o Termo de Responsabilidade (art. 758, § 2º). Na cobrança após ratificação/liquidação, a conversão em renda aplica-se apenas ao depósito em dinheiro; se houver dispensa de garantia, fiança idônea ou seguro aduaneiro, intima-se o responsável (e o fiador ou seguradora) para pagar em 30 dias (art. 761, §§ 1º e 2º).",
    },
    {
        "type": "info",
        "title": "Prazos dos Regimes de Suspensão",
        "text": "A regra geral é de até 1 ano, prorrogável até 5 anos no total (ou acima de 5 anos excepcionalmente, conforme norma do MF). Porém, em mercadoria vinculada a contrato de serviço por prazo certo de relevante interesse nacional, prevalece o prazo previsto no contrato, prorrogável na mesma medida (art. 307, §§ 2º e 3º).",
    },
]

sec01_mermaid = """flowchart TD
    RA["Regimes Aduaneiros"]
    RA --> RAC["Comum - RAC<br/>Caráter definitivo<br/>Despacho para consumo"]
    RA --> RAE["Especiais - RAE<br/>Suspensão sob Termo de Resp.<br/>Regra: despacho para admissão"]
    RA --> RAAE["Áreas Especiais - ZFM, ALC, ZPE<br/>Admissão incentivada<br/>Saída ao País: internação"]
    RAE --> DB["Exceção no RAE: Drawback<br/>Despacho para consumo"]
    RAE --> PRZ["Prazos gerais de suspensão<br/>Até 1 ano, prorrogável até 5 anos<br/>Prevalece contrato de interesse nacional"]"""

sec02_md = r"""Nos termos do **`art. 320` do Decreto nº 6.759/2009 (Regulamento Aduaneiro)**, **independe de qualquer procedimento administrativo** o trânsito aduaneiro relativo às mercadorias abaixo enumeradas, **desde que cumpridas cumulativamente duas condições essenciais**: estarem **regularmente declaradas** e permanecerem **mantidas a bordo**:

1. **Provisões, sobressalentes, equipamentos e demais materiais de uso e consumo** de veículos em viagem internacional, **nos limites quantitativos e qualitativos** da necessidade do serviço e da manutenção do veículo e de sua tripulação e passageiros (`art. 320, I`);
2. **Pertences pessoais da tripulação e bagagem de passageiros em trânsito**, conduzidos nos veículos em viagem internacional referidos no item anterior (`art. 320, II`);
3. **Mercadorias conduzidas por embarcação ou aeronave em viagem internacional**, com **escala intermediária** no território aduaneiro (`art. 320, III`); e
4. **Provisões, sobressalentes, materiais, equipamentos, pertences pessoais, bagagens e mercadorias** conduzidas por embarcações e aeronaves **arribadas, condenadas ou arrestadas**, até que lhes seja dada **destinação legal** (`art. 320, IV`).

### Distinções Essenciais de Prova: Dispensa Total vs. Procedimento Simplificado

As bancas frequentemente confundem as hipóteses de **dispensa absoluta de procedimento administrativo** (`art. 320` — mercadorias mantidas a bordo) com as hipóteses de **procedimento simplificado na modalidade de trânsito de passagem** (`art. 319` — quando há movimentação terrestre/entre veículos pelo território aduaneiro) ou com outras exclusões procedimentais do capítulo:

| Situação Normativa | Tratamento Aduaneiro | Requisito-Chave / Alcance |
| :--- | :--- | :--- |
| **Mercadorias mantidas a bordo (`RA, art. 320, I a IV`)** | **Independe de qualquer procedimento administrativo** de trânsito. | Mercadorias **regularmente declaradas e mantidas a bordo** (provisões/sobressalentes nos limites do serviço, pertences da tripulação, bagagem de passageiros em trânsito, carga em escala intermediária e itens em embarcações/aeronaves arribadas, condenadas ou arrestadas). |
| **Remoção na mesma Zona Primária (`RA, art. 325, § 2º`)** | **Independe de despacho para trânsito** (sujeita apenas a controles especiais da RFB). | Movimentação de mercadorias de uma área ou recinto para outro situado na **mesma Zona Primária**. |
| **Trânsito de passagem simplificado (`RA, art. 319, I a III`)** | Submete-se ao regime de trânsito de passagem mediante **procedimento simplificado** (não é dispensa total). | Transporte pelo território aduaneiro (fora da simples manutenção a bordo do mesmo veículo) de: **(I)** materiais de uso, reposição, conserto, manutenção e reparo destinados a veículos estrangeiros estacionados ou de passagem; **(II)** **bagagem acompanhada de viajante em trânsito**; e **(III)** partes, peças e componentes para manutenção/reparo de embarcações em viagem internacional. |
| **Mesma unidade jurisdicionante (`RA, art. 336, parágrafo único`)** | Pode ter **procedimento simplificado** fixado pela autoridade local. | Trânsito cujos locais de origem e de destino estejam jurisdicionados à **mesma unidade da RFB**. |
| **Remessas postais internacionais (`RA, art. 352`)** | **Inaplicabilidade** do Capítulo do Trânsito Aduaneiro. | Submetem-se às **normas próprias** do tráfego postal internacional. |"""

sec02_callouts = [
    {
        "type": "info",
        "title": "Condição Cumulativa: Declaradas e Mantidas a Bordo",
        "text": "A dispensa de qualquer procedimento administrativo do art. 320 do Regulamento Aduaneiro exige cumulativamente que as provisões, sobressalentes, pertences da tripulação, bagagens de passageiros em trânsito e cargas em escala intermediária (ou em veículos arribados, condenados ou arrestados) estejam regularmente declarados e permaneçam mantidos a bordo. Se a bagagem acompanhada de viajante em trânsito ou peças de reparo circularem pelo território fora dessa condição, aplica-se o procedimento simplificado de trânsito de passagem (art. 319).",
    }
]

sec03_md = r"""O **Drawback** é legalmente qualificado como um **incentivo à exportação** (`Decreto nº 6.759/2009 — RA, art. 383, caput`), voltado a desonerar a cadeia produtiva exportadora da carga tributária incidente sobre insumos importados ou adquiridos no mercado interno (e, na modalidade suspensão, também sobre serviços diretamente vinculados à exportação).

* **Características estruturais:** na importação de mercadorias, processa-se mediante **despacho para consumo** (`DI` / `Duimp`), **independe de exame de similaridade** (`Portaria SECEX nº 44/2020, arts. 7º e 55`), admite operação conjunta por **matriz e filiais** do mesmo CNPJ sob um único ato concessório (`arts. 8º e 56`) e pode ser concedido ainda que o insumo importado tenha alíquota zero ou isenção do II quanto aos demais tributos (`RA, art. 402`).

### Modalidades do Regime

#### 1. Drawback Integrado Suspensão

Concedido no Siscomex pela **Secretaria de Comércio Exterior — SECEX**, por meio do **Departamento de Operações de Comércio Exterior — DECEX** (`RA, art. 386`; `Portaria SECEX nº 44/2020, art. 9º`, na redação da `Portaria SECEX nº 295/2024`), em duas frentes complementares:

* **Mercadorias (`Lei nº 11.945/2009, art. 12`; `RA, art. 383, I`; `Portaria SECEX nº 44/2020, art. 2º`):** suspende o pagamento de **`II`**, **`IPI`**, **`PIS/Pasep`**, **`Cofins`**, **`PIS/Pasep-Importação`**, **`Cofins-Importação`** e **`AFRMM`** na importação, combinada ou não com a aquisição no mercado interno, de mercadoria para emprego ou consumo na industrialização de produto **a ser exportado**. *(No âmbito estadual, a isenção de `ICMS` do Convênio ICMS nº 185/2010 alcança apenas a importação com suspensão federal, não abrangendo aquisições no mercado interno).*
* **Drawback de Serviços (`Lei nº 11.945/2009, art. 12-A`, incluído pela `Lei nº 14.440/2022` e atualizado pela `LC nº 216/2025`; `Portaria SECEX nº 44/2020, art. 2º-A`, incluído pela `Portaria SECEX nº 418/2025`):** suspende **`PIS/Pasep`**, **`Cofins`**, **`PIS/Pasep-Importação`** e **`Cofins-Importação`** na importação ou aquisição interna de **serviços classificados na NBS** vinculados **direta e exclusivamente à exportação** (intermediação/comissão de agente, seguro, despacho aduaneiro, armazenagem, transporte multimodal/unimodal, manuseio, unitização, consolidação, agenciamento, remessa expressa, pesagem, refrigeração e locação/arrendamento operacional de contêineres) ou **associados à entrega no exterior** (instalação/montagem e treinamento), convertendo-se em **alíquota zero** com a efetiva exportação (`art. 12-A, § 6º`). Não se aplica a fabricantes intermediários nem a serviços adquiridos de optantes pelo Simples Nacional (`Portaria SECEX nº 44/2020, art. 5º, parágrafo único`).
* **Prazo de vigência (`RA, art. 388`; `Portaria SECEX nº 44/2020, arts. 19 e 20`):** **1 ano**, contado do deferimento do ato concessório, admitida **uma única prorrogação por igual período (`1 + 1 ano`)**, salvo na produção de **bens de capital (BK) de longo ciclo de fabricação** (ciclo produtivo superior a `1 ano`), em que cabem prorrogações compatíveis até o limite máximo de **5 anos**.

#### 2. Drawback Integrado Isenção

Também concedido pela **SECEX/DECEX** (`Lei nº 12.350/2010, art. 31`; `RA, arts. 383, II, e 393`; `Portaria SECEX nº 44/2020, arts. 48 e 57`), opera sob a lógica de **reposição de estoques**:

* **Desoneração tributária:** concede **isenção do `II`** e **redução a zero das alíquotas do `IPI`, do `PIS/Pasep`, da `Cofins`, do `PIS/Pasep-Importação` e da `Cofins-Importação`** na importação, combinada ou não com aquisição no mercado interno, de **mercadoria equivalente** (mesma espécie, qualidade e quantidade, classificável no mesmo subitem NCM, mesmas funções, mesmos materiais e tecnologia similar — `RA, art. 383, § 1º`; `Portaria SECEX nº 44/2020, art. 52`) à empregada ou consumida na industrialização de produto **já exportado** (cuja aquisição original tenha sofrido tributação sem restituição/compensação, admitidas reposições sucessivas se a primeira foi tributada).
* **Prazos de solicitação e de validade (`Portaria SECEX nº 44/2020, arts. 59, § 1º, II, 60, §§ 1º–2º, e 70`):** somente podem instruir o pedido `DI` registrada ou Nota Fiscal emitida há **não mais de 2 anos** da solicitação; o ato concessório vale por **até 1 ano** da emissão, prorrogável uma única vez até o limite de **2 anos**. Diferenças de preço a maior de até **`5%`** permitem reposição integral da quantidade equivalente; acima de **`5%`**, a reposição integral exige mercadoria **idêntica** mediante justificativa.

#### 3. Drawback Restituição

De competência da **Secretaria Especial da Receita Federal do Brasil — RFB** (`DL nº 37/1966, art. 78, I`; `RA, arts. 383, III, e 397 a 399`), permite a **restituição, total ou parcial, dos tributos pagos na importação** de mercadoria exportada após beneficiamento ou utilizada na fabricação, complementação ou acondicionamento de outra exportada, mediante **crédito fiscal** utilizável em qualquer importação posterior. **Não abrange** aquisições no mercado interno e possui caráter residual na prática aduaneira.

| Modalidade | Órgão Concedente | Escopo da Operação | Tratamento Tributário Atual (`2026`) | Prazos Principais |
| :--- | :--- | :--- | :--- | :--- |
| **Integrado Suspensão** | **SECEX / DECEX** | Importação e/ou mercado interno de mercadorias (e serviços NBS do `art. 12-A`) para produto **a exportar**. | Suspensão de `II`, `IPI`, `PIS/Pasep`, `Cofins`, `PIS/Cofins-Importação` e `AFRMM` (serviços: `PIS/Cofins` internos e importação). | **1 + 1 ano** (até **5 anos** para BK de longo ciclo). |
| **Integrado Isenção** | **SECEX / DECEX** | Importação e/ou mercado interno de mercadoria **equivalente** à usada em produto **já exportado**. | **Isenção de `II`** + **alíquota zero** de `IPI`, `PIS/Pasep`, `Cofins`, `PIS-Importação` e `Cofins-Importação`. | `DI`/NF até **2 anos** antes do pedido; validade de **1 + 1 ano**. |
| **Restituição** | **RFB** | Somente mercadoria **importada** utilizada em produto já exportado. | Restituição total/parcial mediante **crédito fiscal** para importação posterior. | Conforme reconhecimento do direito creditório na RFB. |

### Operações Alcançadas, Tolerância de Resíduos e Fungibilidade

* **Conceito de industrialização e operações equiparadas (`Portaria SECEX nº 44/2020, arts. 2º, 3º, 48 e 49`; `RA, arts. 386-A e 393-B`):** abrange **transformação, beneficiamento, montagem, renovação/recondicionamento e acondicionamento/reacondicionamento**, aplicando-se **tanto na modalidade suspensão quanto na modalidade isenção** às operações de **reparo, criação, cultivo ou atividade extrativista** de produto a exportar ou exportado, bem como ao **fabricante-intermediário** e à **industrialização por encomenda**.
* **Embalagens de transporte (`Portaria SECEX nº 44/2020, arts. 3º, V, §§ 1º e 4º, e 49, V, §§ 1º e 4º`):** em regra, exclui-se a embalagem destinada precipuamente ao transporte (caixas/sacaria/tambores sem acabamento promocional e com capacidade acima de **20 kg** ou superior à venda no varejo). Contudo, desde a `Portaria SECEX nº 216/2022`, admitem-se embalagens de transporte quando integrantes de processo de industrialização ou de reparo/criação/cultivo/extrativismo, **vedados contêineres, *pallets*, sacaria de juta e invólucros retornáveis** ao País.
* **Subprodutos, resíduos e fungibilidade (`RA, arts. 401 e 402-A`):** na concessão, **desprezam-se os subprodutos e resíduos não exportados** cujo montante **não exceda `5%`** do valor do produto importado (`art. 401`). Admite-se a **substituição fungível** de insumos importados ou adquiridos sob o regime por equivalentes adquiridos sem benefício fiscal, nos termos de ato conjunto RFB/SECEX (`art. 402-A`; `Lei nº 11.774/2008, art. 17`).

### Vedações, Simples Nacional, Transição Tributária e Jurisprudência

Não se concede o Drawback Integrado (`RA, art. 383, § 2º`; `Portaria SECEX nº 44/2020, arts. 5º e 51`; `DL nº 1.435/1975, art. 7º`):

1. Para industrialização de produto destinado ao consumo na **Zona Franca de Manaus (ZFM)** ou em **Áreas de Livre Comércio (ALC)**;
2. Para **aquisição no mercado interno** de mercadorias (ou serviços) fornecidas por empresas optantes pelo **Simples Nacional** — embora, desde a `Portaria SECEX nº 216/2022` (`arts. 2º, parágrafo único, III, e 48, § 2º`), a própria empresa optante pelo **Simples Nacional possa ser beneficiária na importação**;
3. Nas hipóteses excluídas da legislação de PIS/Cofins/IPI (`Leis nº 10.637/2002, art. 3º, IV a IX`, `nº 10.833/2003, art. 3º, III a IX`, e `nº 10.865/2004, art. 15, III a V`, como mão de obra paga a pessoa física, bens do ativo imobilizado e edificações/benfeitorias alheias aos insumos consumidos no processo produtivo), nem em importações/exportações proibidas ou suspensas;
4. **Transição da Reforma Tributária (`ADCT, arts. 125 e 126`; `LC nº 214/2025, arts. 90, 91, 542, XLIV e XLIX, e 544`):** em `2026`, permanecem integralmente vigentes as regras atuais de `PIS/Pasep` e `Cofins`; a partir de `1º/01/2027` (extinção de PIS/Cofins e entrada plena da `CBS`), a `LC nº 214/2025` mantém a **suspensão do `IBS` e da `CBS`** para bens materiais e serviços no **Drawback Suspensão** (`art. 90, §§ 2º e 3º`), mas **veda expressamente** a aplicação das modalidades **Drawback Isenção e Drawback Restituição ao `IBS` e à `CBS`** (`art. 91`, preservados o `II` e o regime próprio dos tributos aduaneiros).

> **Súmula 569 do STJ (Tema Repetitivo 165):** *"Na importação, é indevida a exigência de nova certidão negativa de débito no desembaraço aduaneiro, se já apresentada a comprovação da quitação de tributos federais quando da concessão do benefício relativo ao regime de drawback."*"""

sec03_callouts = [
    {
        "type": "warning",
        "title": "Embalagem de Transporte no Drawback",
        "text": "Em regra, não caracteriza industrialização a colocação de embalagem destinada precipuamente ao transporte (sem função promocional e com capacidade acima de 20 kg ou superior à venda a varejo). Admitem-se embalagens de transporte apenas quando integrantes do processo industrial ou de reparo, criação, cultivo ou extrativismo, excluídos contêineres, pallets, sacaria de juta e invólucros retornáveis (Portaria SECEX nº 44/2020, arts. 3º, §§ 1º e 4º, e 49, §§ 1º e 4º).",
    },
    {
        "type": "warning",
        "title": "Vedações, ZFM/ALC e Simples Nacional",
        "text": "É vedado o Drawback para insumos de produtos destinados ao consumo na ZFM ou em ALC e para aquisições no mercado interno junto a fornecedores optantes pelo Simples Nacional (embora a empresa do Simples possa importar como beneficiária). Na transição da LC nº 214/2025 (art. 91), o IBS e a CBS admitem apenas o Drawback Suspensão, não se lhes aplicando as modalidades Isenção e Restituição.",
    },
    {
        "type": "info",
        "title": "Súmula 569 do STJ",
        "text": "Na importação, é indevida a exigência de nova certidão negativa de débito (CND) no desembaraço aduaneiro, se já apresentada a comprovação da quitação de tributos federais quando da concessão do benefício relativo ao regime de drawback.",
    },
]

sec03_mermaid = """flowchart TD
    DB["Regime de Drawback<br/>Incentivo à exportação"]
    DB --> S["Integrado Suspensão - SECEX/DECEX<br/>Bens e serviços NBS para exportar<br/>1 + 1 ano ou até 5 anos para BK"]
    DB --> I["Integrado Isenção - SECEX/DECEX<br/>Reposição de estoque equivalente<br/>Isenção de II e alíquota zero federal"]
    DB --> R["Restituição - RFB<br/>Somente insumo importado<br/>Crédito fiscal para nova importação"]
    S --> T1["Suspende II, IPI, PIS/Cofins<br/>internos e importação e AFRMM"]
    I --> T2["DI ou NF até 2 anos antes<br/>Validade de 1 + 1 ano"]"""

sec04_md = r"""### Operações Especiais e Regimes Atípicos de Drawback

Na sistemática consolidada pelo `Decreto nº 6.759/2009 (RA)` e pela **`Portaria SECEX nº 44/2020`** (atualizada até a `Portaria SECEX nº 486/2026`), distinguem-se **formatos operacionais especiais** dentro dos atos concessórios comuns e **dois regimes atípicos de Drawback** voltados a bens entregues no mercado interno por equiparação legal:

#### 1. Formatos Especiais no Drawback Comum

* **Drawback Intermediário (`RA, arts. 386-A, II, e 393-B, II`; `Portaria SECEX nº 44/2020, arts. 2º, parágrafo único, I, e 48, § 1º, II`):** concedido a **fabricantes-intermediários** que importam e/ou adquirem no mercado interno insumos para industrializar **produto intermediário** fornecido diretamente a **empresas industriais-exportadoras**, que o empregam ou consomem em produto final exportado. Aplica-se às modalidades **suspensão** e **isenção** *(mas não admite Drawback de Serviços — `art. 5º, parágrafo único, I`)*.
* **Solicitação com Discriminação Genérica — "Drawback Genérico" (`Portaria SECEX nº 44/2020, arts. 12, 29 e 42`):** procedimento aplicável ao **Drawback Suspensão** que dispensa a prévia indicação da NCM e da quantidade de cada insumo (mantendo o valor estimado total), cabível quando o bem a exportar tiver **especificações técnicas singulares e for produzido sob encomenda** ou quando houver previsão de emprego de **mais de `900` insumos** *(sendo obrigatória acima de `900` itens e exigindo laudo técnico conclusivo no encerramento)*. **Vedação (`Portaria SECEX nº 358/2024`):** não se aplica a processos produtivos que impliquem fragmentação, separação ou fracionamento de insumos (`art. 12, § 3º`).
* **Operações sem Cobertura Cambial / sem Expectativa de Pagamento:** na regulamentação atual da `Portaria SECEX nº 44/2020`, deixaram de constituir carimbo ou modalidade autônoma apartada, sendo absorvidas nas regras gerais do ato concessório de **Drawback Suspensão** conforme a natureza da importação (observada na análise a agregação de valor do conjunto das operações).

#### 2. Regimes Atípicos de Drawback (Entrega no Mercado Interno)

* **Drawback para Fornecimento no Mercado Interno — Licitação Internacional (`Lei nº 8.032/1990, art. 5º`; `RA, art. 386-B`; `Portaria SECEX nº 44/2020, arts. 81 a 84`):**
  * **Alcance restrito:** opera **exclusivamente na modalidade suspensão** e **somente para importação** de matérias-primas, produtos intermediários e componentes (**vedada** a aquisição de mercadorias no mercado interno — `art. 83`).
  * **Objeto e requisitos:** fabricação, no País, de **máquinas e equipamentos** fornecidos no mercado interno em decorrência de **licitação internacional** (promovida por PJ de direito público ou privado, dos setores público ou privado, inclusive para industrial subcontratada prevista no edital/contrato), contra **pagamento em moeda conversível** oriundo de financiamento de **instituição financeira internacional** da qual o Brasil participe, de **entidade governamental estrangeira** ou do **BNDES com recursos captados no exterior**.
  * **Prazo:** inicia-se no registro da primeira `DI` vinculada e vale até a **data-limite contratual para efetivação do fornecimento** (`art. 83, §§ 1º e 2º`).
* **Drawback para Industrialização de Embarcações (`Lei nº 8.402/1992, art. 1º, § 2º`; `Portaria SECEX nº 44/2020, arts. 76 a 80`):**
  * **Modalidades admitidas:** aplica-se nas modalidades **suspensão** e **isenção** sobre a **importação** de mercadorias utilizadas na industrialização de embarcação destinada à venda no mercado interno (como se exportada fosse). **Não admite** aquisições no mercado interno nem operações de fabricante intermediário (`art. 76, § 1º`).
  * **Prazo:** **1 ano, prorrogável por igual período (`1 + 1 ano`)**; na modalidade **suspensão**, admitem-se prorrogações adicionais até o **limite total de 7 anos**, conforme cronograma contratual de entrega da embarcação (`art. 78, § 1º`).

#### Incidentes e Extinção do Drawback Suspensão

As mercadorias admitidas no **Drawback Suspensão** que deixarem de ser empregadas no processo produtivo ou não tiverem a exportação comprovada sujeitam-se à regularização dos incidentes em **até `30 dias` contados do fim da vigência do ato concessório** — ou **no momento da renúncia** (`RA, art. 390`; `Portaria SECEX nº 44/2020, arts. 37 a 40`):

* **Para mercadorias importadas (`Portaria SECEX nº 44/2020, art. 37, I`):** **(a)** devolução ao exterior; **(b)** destruição sob controle aduaneiro, às expensas do interessado; **(c)** destinação para consumo, com pagamento dos tributos suspensos e acréscimos legais; **(d)** entrega à Fazenda Nacional, livres de despesas e ônus, desde que a autoridade aduaneira concorde em recebê-las; ou **(e)** **transferência para outro regime aduaneiro especial ou regime tributário especial**, mediante manifestação prévia da SECEX e anuência da RFB.
* **Para mercadorias adquiridas no mercado interno e serviços (`arts. 37, II, e 38-A`):** recolhimento dos tributos suspensos com os acréscimos legais cabíveis em até **`30 dias`** do termo final da vigência. *(Não solicitado o encerramento pelo beneficiário em até **`60 dias`** após o vencimento do ato, o encerramento é processado de ofício no estado em que se encontrar — `art. 40, parágrafo único`).*

---

### Admissão Temporária (AT)

O regime aduaneiro especial de **Admissão Temporária** permite a importação de bens que devam permanecer no País durante **prazo fixado**, **sem cobertura cambial** e com finalidade determinada, dividindo-se neste capítulo em duas vertentes (`DL nº 37/1966, art. 75`; `Lei nº 9.430/1996, art. 79`; `RA, art. 353`; `IN RFB nº 1.600/2015`):

1. **Suspensão total** do pagamento dos tributos incidentes na importação (`RA, arts. 354 a 372`) — ex.: bens para feiras, exposições, eventos culturais/esportivos ou instrumentos de banda estrangeira em turnê; *(veículos de turistas do Mercosul e veículos de empresas estrangeiras autorizadas ao transporte internacional ingressam automaticamente no regime independentemente de procedimento administrativo — `arts. 356 e 357`)*;
2. **Utilização econômica (suspensão parcial)**, com **pagamento proporcional** dos impostos federais e do `PIS/Pasep-Importação` e `Cofins-Importação` (`RA, arts. 373 a 378`) — quando os bens forem empregados na **(i) prestação de serviços a terceiros** ou na **(ii) produção de outros bens destinados à venda** (ex.: guindaste estrangeiro alugado para execução de obra no País).

#### Cálculo Proporcional, Dispensas e Vedações Contratuais

* **Percentual proporcional (`RA, art. 373, §§ 2º a 4º`):** corresponde a **`1%` por cada mês** compreendido no prazo de concessão do regime, aplicado sobre o montante dos tributos originalmente devidos na importação comum, ficando o saldo suspenso constituído em **Termo de Responsabilidade** (com garantia exigível salvo dispensa normativa da RFB). *(Nota de transição: para o `IBS` e a `CBS`, a `LC nº 214/2025, arts. 88 e 89, § 1º`, prevê suspensão total na permanência temporária e cobrança proporcional de **`0,033%` por dia** na utilização econômica).*
* **Dispensa do pagamento proporcional (`RA, art. 376`):** até **`31/12/2040`**, ficam dispensados do recolhimento proporcional (ingressando com suspensão total) os bens temporários destinados à exploração, desenvolvimento e produção de petróleo e gás natural (`Repetro`, `art. 458`) e às atividades de transporte, movimentação, armazenamento ou regaseificação de **GNL** (`art. 376, I, 'a' e 'b'`). *(A exceção temporal do `art. 376, II`, para utilização econômica na ZFM exauriu-se em `04/10/2023`, sendo retomada para `IBS`/`CBS` pelo `art. 89, § 3º, II`, da `LC nº 214/2025` até o prazo do `art. 92-A` do ADCT).*
* **Contratos admitidos vs. vedados (`RA, arts. 358, 363, 374 e 379`):** exige-se caráter temporário, ausência de cobertura cambial, adequação à finalidade, utilização exclusiva nos fins e prazo fixados, Termo de Responsabilidade e identificação dos bens. Admitem-se **arrendamento mercantil operacional (*leasing* operacional)**, **aluguel** ou **empréstimo (comodato)**; são **incompatíveis/vedados** o **arrendamento mercantil financeiro (*leasing* financeiro)** contratado com arrendadora no exterior (`RA, art. 379`; `Lei nº 6.099/1974, art. 17`) e a importação definitiva com transferência de propriedade (como compra e venda ou doação definitiva).

#### Prazos de Vigência e Prorrogação

Contados a partir do **desembaraço aduaneiro** (`RA, art. 360`):

* **Suspensão Total — Regra Geral (`RA, arts. 307 e 361`; `IN RFB nº 1.600/2015, arts. 9º e 37`):** prazo inicial de **até `1 ano`** (ou de **`1` a `5 anos`** quando amparado por contrato plurianual), prorrogável quantas vezes forem necessárias até o **limite total de `5 anos`** (admitida prorrogação excepcional acima de `5 anos` para protótipos/pré-séries ou motivo alheio à vontade do beneficiário — `Portaria MF nº 320/2006`; ou pelo prazo do contrato de serviço de relevante interesse nacional — `RA, art. 307, § 2º`).
  * *Prazos específicos relevantes:* veículo/ferramentas de brasileiro radicado no exterior = **até `90 dias`**, prorrogável até **`180 dias` no total** (`RA, art. 362`); veículo/bens de estrangeiro temporário = prazo de permanência do titular, chegando a **até `2 anos`** para embarcação de esporte e recreio de turista ausente temporariamente (`art. 361, §§ 2º a 5º`); embarcação/plataforma registrada no REB atracada em local não alfandegado sem contrato ativo = **`6 meses` + `6 meses`** (`IN RFB nº 1.600/2015, art. 3º, § 2º`).
* **Utilização Econômica — Suspensão Parcial (`RA, art. 374, caput e §§ 1º a 3º`):** concedida pelo **prazo previsto no contrato** de arrendamento operacional, aluguel ou empréstimo, **prorrogável na medida da extensão do prazo contratual**, observado o **limite máximo total de `100 meses`** *(teto de `100 meses` inaplicável ao Repetro — `art. 374, § 3º`)*. Antes de expirar os `100 meses`, o beneficiário deve extinguir o regime, facultada a transferência para outro RAE ou a **concessão de nova admissão temporária sem necessidade de saída física** dos bens do território nacional (`art. 374, § 2º`).

### Extinção da Aplicação e Descumprimento

Dentro da **vigência do regime**, o beneficiário deve requerer uma das cinco providências extintivas para baixa do TR e liberação da garantia (`RA, art. 367, I a V`):

1. **Reexportação** (inclusive parcelada — `art. 367, § 1º`; nos casos restritos do `art. 368`, admite-se também exportação de produto equivalente para partes/peças aeronáuticas isentas ou bens nacionais retornados para reparo/substituição);
2. **Entrega à Fazenda Nacional**, livres de quaisquer despesas, desde que a autoridade aduaneira concorde em recebê-los (sem cobrança dos tributos suspensos — `§ 3º`);
3. **Destruição**, às expensas do interessado (dispensados os tributos suspensos, mas tributado ou reexportado o eventual resíduo economicamente utilizável — `arts. 312 e 367, § 3º`);
4. **Transferência para outro regime aduaneiro especial**; ou
5. **Despacho para consumo** (nacionalização, observados o controle administrativo/licenciamento e a dedução dos valores proporcionais já pagos na utilização econômica — `arts. 367, §§ 5º–7º, e 375`).

* **Descumprimento e multa de `10%` (`RA, arts. 361, § 1º, 369, 370 e 709`; `Lei nº 10.833/2003, art. 72, I`):** o descumprimento de condições, requisitos ou prazos (inclusive pedido de prorrogação protocolado após o termo final, que **não é conhecido**) sujeita o infrator à **multa de `10%` sobre o Valor Aduaneiro** do bem (mínimo de **`R$ 500,00`**), sem prejuízo dos tributos e demais sanções. Se o pedido tempestivo de prorrogação ou de extinção (`incisos II a V`) for indeferido, o beneficiário dispõe de **`30 dias`** da ciência para iniciar a reexportação **sem essa multa** (`arts. 367, § 9º, e 709, § 2º`); já quando iniciada a cobrança do Termo de Responsabilidade por descumprimento, terá **`30 dias`** da notificação para iniciar a reexportação **após pagar a multa de `10%`** ou registrar a `DI` pagando tributos, juros e a multa de `10%` (`art. 370, I e II`)."""

sec04_callouts = [
    {
        "type": "warning",
        "title": "Licitação Internacional vs. Embarcação e Prazo de Incidentes",
        "text": "No Drawback atípico para Fornecimento no Mercado Interno (licitação internacional, art. 386-B), admite-se apenas a modalidade suspensão e somente para insumos importados; já no Drawback para Embarcação cabem suspensão (até 7 anos) e isenção (1 + 1 ano). Em caso de inadimplemento no Drawback Suspensão, os incidentes (devolução, destruição, consumo, entrega ou transferência de regime) devem ser regularizados em até 30 dias após o vencimento do ato.",
    },
    {
        "type": "warning",
        "title": "Contratos Cabíveis e Multa por Descumprimento na AT",
        "text": "Na Admissão Temporária são cabíveis o arrendamento mercantil operacional (leasing operacional), o aluguel e o empréstimo, sendo expressamente vedado o leasing financeiro (RA, art. 379). O descumprimento de prazos, condições ou requisitos enseja multa de 10% sobre o Valor Aduaneiro (mínimo de R$ 500,00 — art. 709), exigida inclusive para reexportar o bem após vencido o prazo sem providência tempestiva (art. 370, I).",
    },
    {
        "type": "info",
        "title": "Prazos e Tributação Proporcional na Admissão Temporária",
        "text": "Na Suspensão Total, a regra geral é de até 1 ano, prorrogável até 5 anos no total (RA, arts. 307 e 361; IN RFB nº 1.600/2015, arts. 9º e 37). Na Utilização Econômica, cobra-se 1% ao mês sobre os tributos originalmente devidos e o prazo acompanha o contrato (prorrogável na medida de sua extensão) até o limite máximo de 100 meses, admitida nova concessão antes do termo final sem saída física do País (art. 374, §§ 1º e 2º).",
    },
]

sec04_mermaid = """flowchart TD
    AT["Admissão Temporária<br/>Sem cobertura cambial"]
    AT --> ST["Suspensão Total<br/>Sem utilização econômica"]
    AT --> UE["Utilização Econômica<br/>Serviços a terceiros ou produção para venda"]
    ST --> STP["Regra geral: até 1 ano<br/>Prorrogável até 5 anos no total"]
    UE --> UET["Pagamento proporcional: 1% ao mês<br/>Saldo suspenso em Termo de Resp."]
    UE --> UEP["Prazo previsto no contrato<br/>Prorrogável até o teto de 100 meses"]"""

def build_section(sec_id, md, callouts, mermaid):
    orig = dict(by_id[sec_id])
    return {
        "section_id": orig["section_id"],
        "topic_id": orig["topic_id"],
        "title": orig["title"],
        "sort_order": orig["sort_order"],
        "content_unit_id": orig["content_unit_id"],
        "stable_key": orig["stable_key"],
        "content_markdown": md,
        "callouts": callouts,
        "mnemonics": orig["mnemonics"],
        "flashcards": orig["flashcards"],
        "mermaid_mindmap": mermaid,
    }

proposal = [
    build_section("regimes-aduaneiros-sec-01", sec01_md, sec01_callouts, sec01_mermaid),
    build_section("regimes-aduaneiros-sec-02", sec02_md, sec02_callouts, None),
    build_section("regimes-aduaneiros-sec-03", sec03_md, sec03_callouts, sec03_mermaid),
    build_section("regimes-aduaneiros-sec-04", sec04_md, sec04_callouts, sec04_mermaid),
]

(folder / "proposta.json").write_text(
    json.dumps(proposal, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8",
)
print("Saved proposta.json with", len(proposal), "sections")
