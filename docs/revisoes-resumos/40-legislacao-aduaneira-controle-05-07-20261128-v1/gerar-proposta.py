import json
import os

folder = os.path.dirname(os.path.abspath(__file__))
live = json.load(open(r"C:\Users\Naussen\.gemini\antigravity\brain\0854c539-b3e1-4baa-b28f-49e15bad6dd2\scratch\controle_05_07_live.json", encoding="utf-8"))
targets = {t["section_id"]: t for t in live["targets"]}

SEC05_MD = """### Requisitos para a Entrega Física da Mercadoria pelo Depositário

Em regra, concluído o desembaraço aduaneiro, a Receita Federal do Brasil (RFB) registra no sistema a autorização para a **entrega física da mercadoria** ao importador (`Decreto-Lei nº 37/1966, art. 51`; `Decreto nº 6.759/2009 — Regulamento Aduaneiro, art. 576`). É essencial distinguir as competências federais e estaduais envolvidas nessa etapa:

* **AFRMM (competência federal):** nos modais marítimo, fluvial ou lacustre, o desembaraço e a entrega (inclusive antecipada) dependem da informação eletrônica, pelo Ministério competente, do pagamento, isenção, suspensão ou não incidência do **Adicional ao Frete para a Renovação da Marinha Mercante (AFRMM)** (`Lei nº 10.893/2004, art. 12`; `RA, art. 575, §§ 1º a 3º`).
* **ICMS (competência estadual/distrital):** a entrega física pelo depositário — inclusive na **entrega antecipada** antes do desembaraço — exige a comprovação do pagamento ou da exoneração/dispensa do **ICMS** segundo a legislação da respectiva Unidade da Federação (`LC nº 87/1996, art. 12, IX e §§ 2º e 3º`; `RA, art. 576, §§ 1º e 2º`), por meio eletrônico (`GLME`/débito automático em convênio Siscomex) ou documento próprio. **Atenção:** o Ministro da Fazenda **não** dispensa ICMS estadual; a ressalva legal refere-se às hipóteses de exoneração ou diferimento previstas na legislação estadual aplicável.

> **Inspeção em Canal Verde:** mesmo após parametrização para o **Canal Verde**, havendo **indícios de irregularidade**, a autoridade aduaneira pode determinar a verificação física ou redirecionar a declaração para conferência antes da entrega (`IN SRF nº 680/2006, art. 21, § 2º`).

#### Obrigações do Importador e do Depositário

Conforme a `IN SRF nº 680/2006` (`arts. 51 a 60`), aplicam-se as seguintes regras operacionais:

* **Documentos apresentados pelo importador ao depositário (`art. 54`):**
  1. Comprovante de recolhimento ou de exoneração do **ICMS** (dispensada a apresentação física quando o Estado possuir convênio de débito automático no Siscomex ou quando a consulta eletrônica de autorização de entrega já indicar a dispensa);
  2. **Nota Fiscal de Entrada** emitida em nome do importador (admitida a **NF-e**), ressalvadas as dispensas da legislação estadual;
  3. **Via original do conhecimento de carga** (ou documento equivalente como prova de posse/titularidade, `Código Civil — Lei nº 10.406/2002, art. 754`), sendo válida a via assinada por procurador legalmente constituído pelo transportador, inclusive domiciliado no País (`ADI RFB nº 2/2020`); e
  4. **Documento de identificação** da pessoa física responsável pela retirada.
* **Deveres e vedações do depositário (`arts. 55 a 57`):** confirmar no Siscomex/Portal Único a autorização de entrega da RFB, a ausência de bloqueio no `CE-Mercante` e, no **despacho antecipado**, se já houve a **retificação da DI** informando a chegada efetiva da carga (`Portaria Coana nº 70/2022, art. 5º`); conferir os documentos do `art. 54`; registrar data/hora, CPF/identidade de quem retira, CNPJ da transportadora, placas dos veículos e CNH dos condutores; comunicar imediatamente indícios de irregularidade à RFB; e arquivar cópias e registros por **5 anos** contados do primeiro dia útil do ano seguinte ao da entrega (`art. 57`).
* **Vedação de exigir o CI (`art. 56`):** cumpridos os requisitos legais e autorizada a entrega pela RFB, o depositário **não pode obstar a retirada** nem exigir a apresentação do **Comprovante de Importação (CI)**, sem prejuízo de controles específicos de outros órgãos anuentes e das obrigações contratuais privadas de armazenagem e movimentação. Em ponto de fronteira alfandegado sem depositário, a própria autoridade aduaneira libera a carga mediante exame dos documentos do `art. 54` (`art. 60`).
* **Entrega fracionada terrestre (`arts. 61 e 62`):** na importação por **via terrestre** cujo volume ou peso impeça o transporte em um único veículo, sob uma única DI e um único conhecimento de carga, admite-se a entrega fracionada: os lotes subsequentes ao primeiro devem ingressar em até **30 dias** do início do despacho (prorrogáveis justificadamente), registrando-se entrega antecipada nos primeiros lotes e o desembaraço/baixa final no último lote (vedada para produtos de origem animal segundo norma agropecuária específica).

---

### Cancelamento da Declaração de Importação (`RA, art. 577`; `IN SRF nº 680/2006, art. 63`)

A autoridade aduaneira pode cancelar declaração já registrada, **de ofício** ou **a pedido fundamentado do importador** (p.ex., erro de CPF/CNPJ do importador, duplicidade de registro, mercadoria não embarcada ou obrigatoriedade de uso da Duimp), mas o cancelamento **não exime o importador da responsabilidade por eventuais infrações** (`art. 577, parágrafo único`). **Não será autorizado** o cancelamento quando houver indícios de infração aduaneira ou quando se tratar de mercadoria sujeita a **pena de perdimento**.

---

### Revisão Aduaneira (`DL nº 37/1966, art. 54`; `RA, art. 638`)

A **revisão aduaneira** é o ato fiscalizatório realizado **após o desembaraço aduaneiro** (de forma seletiva por gerenciamento de riscos, e **não** obrigatória em toda operação) pelo qual se apura a regularidade do pagamento dos **impostos e demais gravames** devidos à Fazenda Nacional, da aplicação de **benefício fiscal** e da exatidão das informações prestadas pelo importador na declaração de importação (`DI`/`Duimp`) ou pelo exportador na declaração de exportação (`DE`/`DU-E`).

* **Prazo decadencial de 5 anos (`art. 638, §§ 1º e 2º`, c/c `arts. 752 e 753`):** deve estar concluída em **5 anos**, contados:
  * **I — na importação:** da data do **registro da declaração de importação** correspondente (`DL nº 37/1966, art. 54`);
  * **II — na exportação:** da data do **registro de exportação** (atualmente integrado no registro da `DU-E`).
* **Marco de conclusão (`art. 638, § 3º`):** considera-se concluída a revisão aduaneira na **data da ciência, ao interessado**, da exigência do crédito tributário apurado.

---

### Entrega Antecipada antes da Conclusão da Conferência (`RA, arts. 579 e 579-A`; `IN SRF nº 680/2006, arts. 47 e 62-F`)

A entrega antecipada é medida excepcional que transfere ao importador a **guarda física** da mercadoria (frequentemente sob compromisso de depositário de não consumir, comercializar ou utilizar o bem até o desembaraço), **sem equivaler ao desembaraço definitivo** e **vedada a pessoa inadimplente** em casos anteriores (`RA, art. 579, parágrafo único`; `IN SRF nº 680/2006, art. 47, § 2º`). Além da prioridade para bens de **pesquisa científica e tecnológica** (`art. 579-A`) e da descarga direta de **granéis** nos canais amarelo, vermelho ou cinza (`art. 62-F`), o Auditor-Fiscal responsável pode autorizá-la, a requerimento do importador (`art. 47`, com redação dada pela `IN RFB nº 1.356/2013` e atos posteriores), nas seguintes hipóteses:

* **I —** Indisponibilidade de estrutura física suficiente para armazenagem ou inspeção no recinto do despacho ou em recintos próximos;
* **II —** Necessidade de **montagem complexa** da mercadoria para realização de sua conferência física;
* **III —** Inexistência de meios práticos no recinto para executar **marcação, etiquetagem** ou outro processo exigido para utilização ou comercialização no País;
* **IV —** Mercadoria sujeita a confirmação, por **exame técnico-laboratorial**, de atendimento a norma técnica para comercialização;
* **V —** Retirada imediata para preservar a **salubridade ou segurança** do recinto, ou por motivo de **defesa nacional**;
* **VI —** Situação de **calamidade pública**, garantia do abastecimento da população, saúde ou ordem públicas, defesa do meio ambiente ou outra urgência pública notória *(nota: a entrega antes mesmo dos registros administrativos prevista no `art. 54` da `Lei nº 13.043/2014`, com regularização em `30 dias` sob pena de perdimento, permanece dependente de regulamentação do Poder Executivo)*;
* **VII —** Importação ou reimportação de bens da União para emprego militar ou apoio logístico em **missões de paz** no exterior;
* **VIII —** Importador certificado como **OEA-Conformidade Nível 2**, empresas autorizadas em **ZPE** (`Portaria Coana nº 78/2013`) e demais hipóteses da Coana ou sob **Termo de Guarda** de anuentes na `Duimp/LPCO` (como `MAPA` e `ANVISA`)."""

SEC05_CALLOUTS = [
    {
        "title": "Entrega pelo Depositário: ICMS, Conhecimento e Vedação de Exigir o CI",
        "type": "warning",
        "text": "A entrega física (inclusive antecipada) exige comprovação ou exoneração do ICMS segundo a legislação estadual (o Ministro da Fazenda não dispensa ICMS), NF-e de entrada, via original do conhecimento de carga (válida a assinada por procurador constituído — ADI RFB nº 2/2020) e identificação de quem retira. Autorizada a entrega pela RFB, é vedado ao depositário exigir o Comprovante de Importação (CI), e o cancelamento da DI é proibido diante de indícios de infração ou pena de perdimento.",
    },
    {
        "title": "Revisão Aduaneira: 5 Anos e Marco da Ciência ao Interessado",
        "type": "info",
        "text": "A revisão aduaneira ocorre após o desembaraço de forma seletiva (não obrigatória em todo despacho) e deve estar concluída em 5 anos contados do registro da DI (importação) ou do registro de exportação/DU-E (exportação), considerando-se concluída na data da ciência ao interessado da exigência do crédito tributário apurado (RA, art. 638, §§ 2º e 3º).",
    },
]

SEC05_MERMAID = """flowchart TD
    Pos["Fluxo Pós-Conferência e Exceções"] --> Ent["Entrega pelo Depositário"]
    Pos --> Ant["Entrega Antecipada"]
    Pos --> Rev["Revisão Aduaneira"]
    Ent --> Doc["ICMS + NF-e + Conhecimento Original"]
    Ent --> Ved["Vedado Exigir o CI"]
    Ant --> Guarda["Guarda sem Desembaraço - Vedada a Inadimplente"]
    Rev --> Prazo["Até 5 Anos do Registro - Conclui na Ciência"]"""

SEC06_MD = """### Conceito, Abrangência e Exceções ao Despacho de Exportação

O **despacho aduaneiro de exportação** é o procedimento fiscal mediante o qual é verificada a exatidão dos dados declarados pelo exportador em relação à mercadoria, aos documentos apresentados e à legislação específica, com vistas ao seu **desembaraço aduaneiro** e à sua **saída para o exterior** (`Decreto nº 6.759/2009 — Regulamento Aduaneiro, art. 580`; `IN RFB nº 1.702/2017, art. 4º`). Aplicam-se subsidiariamente ao despacho de exportação, no que couber, as normas do despacho de importação (`DL nº 1.578/1977, art. 8º`; `RA, art. 596`).

* **Regra de universalidade (`RA, art. 581`; `IN RFB nº 1.702/2017, art. 3º`):** toda mercadoria destinada ao exterior — **inclusive a reexportada**, em operação definitiva ou temporária, com ou sem incidência tributária ou cobertura cambial — está sujeita a despacho de exportação, ressalvadas apenas as exceções normativas expressas.
* **Dispensa facultativa na devolução antes da DI (`art. 581, parágrafo único`):** a mercadoria estrangeira a ser devolvida ao exterior **antes de submetida a despacho de importação** pode ser dispensada do despacho de exportação nos termos de ato da RFB.
* **Dispensa de malas diplomática e consular (`art. 582`, c/c `art. 547`):** é dispensada de despacho de exportação a saída do País de **mala diplomática** e de **mala consular**, preservada a distinção das Convenções de Viena: apenas a **mala diplomática** goza de **inviolabilidade absoluta** (`Decreto nº 56.435/1965 — CVRD, Art. 27, § 3º`: não pode ser aberta nem retida), ao passo que a **mala consular** possui **inviolabilidade relativa** (`Decreto nº 61.078/1967 — CVRC, Art. 35, § 3º`: havendo razões sérias para crer que contenha objetos estranhos à função, pode-se solicitar sua abertura por representante autorizado do Estado que envia, devolvendo-se à origem em caso de recusa).
* **Urna funerária (`art. 583`):** não é dispensada de despacho, mas submete-se a despacho em **caráter prioritário e mediante rito sumário**, antes da saída para o exterior, com base no conhecimento de carga ou documento equivalente e manifestação da autoridade sanitária.

---

### Do Modelo Clássico (`RE` + `DE`) à Declaração Única de Exportação (`DU-E`)

No texto literal do Regulamento Aduaneiro (`arts. 584 a 588`), o despacho estruturava-se em dois atos sucessivos no Siscomex: o **Registro de Exportação (`RE`)**, disciplinado pela SECEX com dados comerciais, financeiros, cambiais e fiscais para definir o enquadramento da operação (`arts. 584 e 585`), e a **Declaração de Exportação (`DE`)**, documento-base do despacho perante a RFB (`art. 586`, admitindo que uma `DE` reunisse vários `REs`, mas não mais de uma `DE` para o mesmo `RE`).

No **Portal Único de Comércio Exterior**, com fundamento no `art. 586, parágrafo único`, do RA, a **`IN RFB nº 1.702/2017`** substituiu os antigos `RE`, `DE` e `DSE` pela **Declaração Única de Exportação (`DU-E`)**:

* **Integração com NF-e/SPED e módulo CCT (`IN RFB nº 1.702/2017, arts. 2º, 8º e 10`):** a `DU-E` unifica as informações aduaneiras, administrativas, comerciais, financeiras, tributárias, fiscais e logísticas, utilizando automaticamente os dados da **Nota Fiscal Eletrônica (`NF-e`)** via integração com o **SPED** (ressalvadas as hipóteses legais sem nota fiscal ou com nota em papel) e controlando a movimentação física no módulo **Controle de Carga e Trânsito (`CCT`)** por meio da **Referência Única da Carga (`RUC`)** ou **Master (`MRUC`)**, além de integrar as licenças/anuências no módulo **LPCO**.
* **Formas de exportação na DU-E (`art. 2º, IV a VII`):** **exportação própria** (declarante é o próprio exportador), **por conta e ordem de terceiro** (pessoa jurídica contratada promove o despacho), **consorciada** (dois ou mais exportadores em uma única `DU-E`) e **por operador de remessa expressa ou postal** (`courier` ou `ECT`).
* **Unidades da RFB e despacho domiciliar (`arts. 2º, II, e 9º`):** distingue-se a **unidade da RFB de despacho** (que jurisdiciona o local da conferência e do desembaraço — inclusive no **despacho domiciliar**, realizado fora de recinto aduaneiro sob responsabilidade do exportador) da **unidade da RFB de embarque** (que controla o ponto da zona primária de efetiva saída do País; no consumo de bordo, venda interna de pedras preciosas a não residente e `DAC`/exportação ficta, ambas coincidem na unidade jurisdicionante do local da operação).

---

### Documentos Instrutivos e Retificação (`RA, arts. 587 e 588`; `IN RFB nº 1.702/2017, art. 18`)

* **Regra do Regulamento Aduaneiro (`art. 588`):** prevê a instrução com a `1ª` via da nota fiscal, a via original do conhecimento e do manifesto internacional de carga (`MIC/DTA` ou `TIF/DTA`) nas exportações por via **terrestre, fluvial ou lacustre**, e outros documentos exigidos em legislação específica ou acordos internacionais (como fatura comercial e certificado de origem).
* **Regime digital vigente na DU-E (`IN RFB nº 1.702/2017, art. 18`):** fica **dispensada a apresentação física da `NF-e` ou do `DANFE`** (`§ 2º`); a nota fiscal em papel (quando admitida) e os demais documentos instrutivos devem ser disponibilizados **em meio digital** via funcionalidade de *Anexação de Documentos Digitalizados* no Portal Siscomex sempre que a `DU-E` for direcionada a **canal diferente do verde** (`§ 1º`), mantendo-se os originais sob guarda pelo prazo decadencial. A retificação de dados pode ocorrer de ofício ou a requerimento do exportador (`RA, art. 587`)."""

SEC06_CALLOUTS = [
    {
        "title": "Transição RE/DE para DU-E e Dispensa Física de NF-e/DANFE",
        "type": "info",
        "text": "Embora os arts. 584 a 588 do Regulamento Aduaneiro ainda mencionem o Registro de Exportação (RE) e a Declaração de Exportação (DE), no Portal Único Siscomex a IN RFB nº 1.702/2017 unificou RE, DE e DSE na Declaração Única de Exportação (DU-E), integrada ao SPED e ao módulo CCT, dispensando a entrega física da NF-e ou do DANFE e exigindo anexação digital dos demais documentos apenas nos canais diferentes do verde.",
    },
    {
        "title": "Exceções ao Despacho vs. Rito Sumário na Exportação",
        "type": "warning",
        "text": "Toda mercadoria destinada ao exterior (inclusive a reexportada) sujeita-se a despacho de exportação. São dispensadas as malas diplomática (inviolabilidade absoluta — CVRD) e consular (inviolabilidade relativa — CVRC), podendo ser dispensada também a devolução ao exterior antes da DI (art. 581, parágrafo único). Já a urna funerária não é dispensada: submete-se a despacho prioritário e de rito sumário antes da saída (art. 583).",
    },
]

SEC06_MERMAID = """flowchart TD
    DE["Despacho de Exportação"] --> Abr["Abrangência e Exceções"]
    DE --> Doc["Declaração Base no Siscomex"]
    DE --> Loc["Unidades da RFB"]
    Abr --> Regra["Universal - Inclui Reexportação e Urna em Rito Sumário"]
    Abr --> Disp["Dispensa: Malas Diplomática e Consular ou Devolução pré-DI"]
    Doc --> Legado["RA arts. 584 a 588: RE + DE"]
    Doc --> Vigente["Portal Único: DU-E + NF-e/SPED + CCT/LPCO"]
    Loc --> UDesp["Unidade de Despacho: Conferência e Desembaraço"]
    Loc --> UEmb["Unidade de Embarque: Zona Primária e Saída"]"""

SEC07_MD = """### Fluxo Operacional do Despacho de Exportação (`RA, arts. 589 a 595`; `IN RFB nº 1.702/2017`)

No Portal Único Siscomex, o início efetivo do procedimento fiscal de exportação ocorre com a **Apresentação da Carga para Despacho (`ACD`)**, executada automaticamente quando a `DU-E` está registrada e toda a carga está recepcionada no módulo `CCT` — ou **imediatamente após o registro da `DU-E`** nas exceções de **despacho domiciliar** e de **embarque antecipado** (`IN RFB nº 1.702/2017, arts. 56 e 57`). A `ACD` encerra a espontaneidade para retificar ou cancelar a declaração sem aval fiscal e submete a operação ao **gerenciamento de riscos** (`RA, art. 589, parágrafo único`; `IN RFB nº 1.702/2017, art. 58`), com **três canais de seleção** (não há canal amarelo nem cinza na exportação):

* **Canal Verde:** registro automático do desembaraço aduaneiro, dispensadas a análise documental e a verificação física;
* **Canal Laranja:** realização de **análise documental** e, não havendo irregularidade, desembaraço sem verificação física *(nota: no rito legado da `DE` na `IN SRF nº 28/1994`, os documentos eram recepcionados em até `15 dias`; na `DU-E`, a disponibilização ocorre por anexação digital no Portal Único, `art. 18, § 1º`)*;
* **Canal Vermelho:** realização cumulada de **análise documental e verificação da mercadoria** antes do desembaraço.

#### Conferência, Desembaraço, Trânsito e Averbação

* **Conferência e verificação física (`RA, arts. 589 e 590`):** visa identificar o exportador, verificar a mercadoria e a correção de sua natureza, classificação fiscal, quantificação e preço, e confirmar obrigações fiscais e administrativas. A verificação física é executada por **AFRFB** ou, sob sua supervisão, por **ATRFB**, na presença do viajante, do exportador ou de seus representantes — podendo ocorrer, dispensada a presença do exportador/viajante, perante o **depositário** (em recinto alfandegado, `§ 1º`) ou perante o **transportador** ou seus prepostos (para bagagem ou carga sob sua responsabilidade, `§§ 2º e 3º`), que passam a representá-los.
* **Interrupção do despacho (`IN RFB nº 1.702/2017, art. 68`):** ocorre na tentativa de exportar bem de **saída proibida** ou diante de **ocultação do sujeito passivo, real vendedor, comprador ou responsável** mediante fraude, simulação ou interposição fraudulenta.
* **Desembaraço aduaneiro (`RA, arts. 591 e 592`):** ato na **unidade de despacho** que conclui a conferência e **autoriza o embarque** (vias aquaviária/aérea) ou a **transposição de fronteira** (vias terrestre/ferroviária). Divergência ou infração **não impeditiva da saída** não obsta o desembaraço, assegurados os meios de prova (`art. 591, parágrafo único`). Na **reexportação**, o desembaraço depende do **prévio pagamento das multas** cabíveis (`art. 592`). Se a saída ocorrer por local distinto, realiza-se o **trânsito aduaneiro de exportação** após o desembaraço até a **unidade de embarque**.
* **Averbação do embarque (`RA, art. 593`; `IN RFB nº 1.702/2017, arts. 89 a 93`):** ato final que **confirma a efetiva saída da mercadoria do País** (ou o aperfeiçoamento da **exportação ficta / `DAC`**, mesmo sem saída física, `RA, arts. 233 e 234`), ocorrendo automaticamente após desembaraço, conclusão de eventual trânsito, evento **Carga Completamente Exportada (`CCE`)** e ausência de exigências ativas. Apenas a `DU-E` **averbada** comprova a exportação para fins fiscais, cambiais e comerciais, gerando evento eletrônico automático ao **SPED** nas `NF-e` e dispensando o antigo Memorando de Exportação (`Convênio ICMS 203/2017`).

#### Situações Especiais e Cancelamento na Exportação

* **Embarque antecipado vs. Despacho *a posteriori* (distinção de prova):**
  * **Embarque antecipado (`IN RFB nº 1.702/2017, arts. 96 a 98`):** a `DU-E` é registrada **antes do embarque** (inicialmente sem nota fiscal, quando há incerteza da quantidade exata — p.ex., granéis aquaviários não conteinerizados ou embarques parcelados de longa duração; vedado para carga em contêiner ou nos modais aéreo/terrestre), ficando postergados para **depois do embarque** a inclusão da `NF-e` por retificação e o **desembaraço**;
  * **Despacho *a posteriori* (`RA, art. 595, II`; `IN RFB nº 1.702/2017, arts. 102 a 104`):** a própria declaração (`DU-E`) é registrada **após a saída efetiva da mercadoria do País**, nas hipóteses normativas taxativas (fornecimento de uso e consumo de bordo em tráfego internacional, exportação de energia elétrica, venda de pedras preciosas/joalheria em loja franca ou no mercado interno a não residente em moeda estrangeira, partes/peças na manutenção aeronáutica e convolação em exportação definitiva de bens em exportação temporária ou consignação); o atraso no prazo impede novas operações *a posteriori* até a regularização.
* **Embarques fracionados / múltiplos veículos:** no modelo legado da `DE` terrestre admitia-se o despacho fracionado em até `30 dias` para cargas indivisíveis em vários veículos; na `DU-E`/`CCT`, a recepção e entrega fracionada de lotes operam nativamente pela integração das `NF-e` e documentos de transporte (`MIC/DTA` e `TIF/DTA`) até o evento `CCE`.
* **Cancelamento (`RA, art. 594`):** pode ocorrer diretamente pelo declarante antes da entrega da carga (situação registrada/desembaraçada), pelo AFRFB a pedido ou de ofício após a `ACD`, ou **automaticamente após 15 dias do registro sem `ACD`** — **nunca eximindo o exportador da responsabilidade por eventuais infrações** (`art. 594, parágrafo único`).

---

### Casos Especiais de Controle Aduaneiro (`RA, arts. 597 a 637`; `Portaria SECEX nº 249/2023`)

| Mercadoria / Situação | Regra Jurídica, Órgão Competente e Exceções |
| :--- | :--- |
| **Precursores químicos vs. Drogas (`arts. 597 e 598`)** | Produtos químicos precursores **não** submetidos ao Ministério da Saúde sujeitam-se a licença e autorização prévia da **Polícia Federal** conforme portaria do **Ministro da Justiça** (`Lei nº 10.357/2001`, dispensada licença abaixo dos limites regulamentares); já **drogas e matérias-primas** sob controle sanitário exigem licença da autoridade sanitária competente — **MS/ANVISA** (`Lei nº 11.343/2006, art. 31`). |
| **Fumo, Cigarros e Tabaco (`arts. 599 a 604`)** | Importação de cigarros (`NCM 2402.20.00`) exclusiva por empresa com **Registro Especial na RFB**, vedada marca **não comercializada no país de origem** (`art. 600`), exigidos selo de controle com CNPJ/preço e embalagem em português (`art. 601`). Na exportação, proibida a venda no País e exigida nas embalagens destinadas à América do Sul/Central, Caribe ou *ship's chandler* a expressão *"Somente para exportação - proibida a venda no Brasil"* (`art. 603`). Tabaco em folha só pode ser exportado por empresa registrada para beneficiamento/enfardamento, salvo aquisição por *trading* com fim específico de exportação (`art. 604`). |
| **Marca Falsificada e Direito Autoral (`arts. 605 a 610`)** | A autoridade aduaneira pode reter, **de ofício ou a requerimento** (admitida exigência de garantia contra abuso, `art. 608, parágrafo único`), produtos com marca falsificada/imitada, falsa indicação de procedência ou violação de direito autoral, notificando o titular para que, em **10 dias úteis** (prorrogáveis **uma única vez por igual período**, `art. 606, § 1º`), promova queixa e peça **apreensão judicial**; sem comprovação no prazo, o despacho prossegue se regulares as demais condições (`art. 607`). Em falsificação de **armas, brasões ou distintivos oficiais**, a RFB promove representação fiscal para fins penais (`art. 606, § 2º`). Fonogramas, livros e obras audiovisuais exigem selos/sinais de direito autoral (`art. 609`). |
| **Brinquedos, Réplicas e Simulacros de Armas (`art. 611`)** | **Vedada a importação** de brinquedos, réplicas e simulacros de armas de fogo que com estas se possam confundir (`Lei nº 10.826/2003, art. 26`), excetuados apenas **réplicas e simulacros** destinados à **instrução, ao adestramento ou à coleção de usuário autorizado**, nas condições fixadas pelo **Comando do Exército** (`parágrafo único`). |
| **Bens Sensíveis e Materiais Nucleares (`arts. 612 a 614`)** | A exportação de **bens sensíveis** (bens de **uso duplo** relevantes para aplicação bélica e bens das áreas nuclear, química e biológica — `Lei nº 9.112/1995`) depende de prévia autorização do **Ministério da Ciência, Tecnologia e Inovação (`MCTI`)** (`art. 612`); já a importação e a exportação de **materiais nucleares** (ou minérios com elementos nucleares coexistentes) exigem autorização da **CNEN** (`arts. 613 e 614`; `Lei nº 6.189/1974`). |
| **Medicamentos, Cosméticos, Saneantes e OGM (`arts. 615 e 616`)** | Medicamentos, drogas, insumos farmacêuticos, correlatos, produtos de higiene, cosméticos, perfumes e saneantes domissanitários só podem ser importados/exportados por empresas autorizadas pelo **MS/ANVISA** e licenciadas pelo órgão sanitário (`art. 615`). Organismos geneticamente modificados (**OGM**) e derivados para pesquisa ou uso comercial exigem autorização ou observância das normas da **CTNBio** e órgãos de fiscalização (`art. 616`; `Lei nº 11.105/2005`). |
| **Biodiesel e Gás Natural (`arts. 617 a 618-A`)** | **Biodiesel:** importação exclusiva por PJ constituída sob leis brasileiras com sede/administração no País, autorização da **ANP** e **Registro Especial na RFB** (produtor de pequeno porte pode obter registro provisório por período **não superior a 6 meses**, `art. 617, § 1º`; do cancelamento cabe recurso em **10 dias**, `art. 618, § 2º`). **Gás natural:** importação e exportação por empresa ou consórcio sob leis brasileiras com sede/administração no País, mediante autorização do **Ministério de Minas e Energia (`MME`)** segundo diretrizes do `CNPE` (`art. 618-A`). |
| **Agrotóxicos e Proibição do DDT (`arts. 619 e 619-A`)** | Agrotóxicos e afins exigem registro federal prévio conforme diretrizes de saúde, meio ambiente e agricultura (`art. 619`); é **proibida** a importação, a exportação e o armazenamento de **DDT** (`art. 619-A`; `Lei nº 11.936/2009`). |
| **Fauna, Peles/Couros, Espécies Aquáticas e Equídeos (`arts. 620 a 625`)** | Introdução no País de animal da **fauna silvestre** exige parecer técnico e licença do **MMA/IBAMA**, e o transporte ao exterior de animais silvestres/insetos exige guia de trânsito (dispensada para instituições científicas oficiais, `arts. 620 e 622`). É **proibida a exportação de peles e couros de anfíbios e répteis em bruto** (`art. 621`; `Lei nº 5.197/1967, art. 18`). Espécies aquáticas ornamentais/aquicultura exigem permissão oficial (`art. 623`). **Cavalos importados para reprodução** têm exportação proibida salvo permanência mínima de **3 anos consecutivos** como reprodutores no País (`art. 624`), e equídeos temporários para competições/eventos devem sair em até **60 dias** do término (`art. 625`). |
| **Patrimônio Arqueológico, Obras Monárquicas e Livros Antigos (`arts. 626 a 632`)** | Objetos de interesse **arqueológico, pré-histórico, numismático ou artístico** exigem licença expressa do **IPHAN**, sob pena de apreensão sumária em favor do IPHAN (`arts. 626 e 627`). Obras de arte e ofícios produzidos no Brasil (ou oriundos de Portugal/estrangeiros retratando o País) **até o fim do período monárquico** (`arts. 628 e 629`, destinação a museus) e **bibliotecas/acervos brasileiros dos séculos XVI a XIX**, coleções de periódicos com **mais de 10 anos** e originais/cópias antigas de partituras (`arts. 631 e 632`, destinação ao patrimônio público) têm saída proibida, salvo autorização excepcional do **Ministério da Cultura**. |
| **Diamantes Brutos — Processo de Kimberley (`arts. 633 a 636`)** | Importação e exportação (`SH 7102.10, 7102.21 e 7102.31`) exigem o **Certificado do Processo de Kimberley (`SCPK`)**, certificação internacional de origem criada para coibir o comércio de diamantes de conflito, sendo **proibidas** operações com países não participantes (`arts. 633 e 634`; `Lei nº 10.743/2003`; lista no `art. 55` da `Portaria SECEX nº 249/2023`). Na exportação de diamantes produzidos no País, o certificado é emitido pela **Agência Nacional de Mineração (`ANM`)** — que sucedeu o extinto DNPM pela `Lei nº 13.575/2017` —, cabendo à RFB examinar os lotes e emitir certificado substituto se abrir o invólucro (`arts. 635 e 636`). |
| **Resíduos Sólidos, Rejeitos e Pneus Usados (`art. 636-A` e `ADPF 101/STF`)** | É **proibida a importação** de resíduos sólidos perigosos e rejeitos, bem como de resíduos que causem dano ao meio ambiente ou à saúde pública, animal ou vegetal, **ainda que para tratamento, reforma, reuso, reutilização ou recuperação** (`Lei nº 12.305/2010, art. 49`; devolução segundo a Convenção da Basileia). Na **`ADPF 101`** (Plenário, Rel. Min. Cármen Lúcia, j. `24/06/2009`), o **STF** declarou **constitucional** a proibição federal de importação de **pneus usados de qualquer espécie (inclusive remoldados)**, por tutela da saúde (`CF, art. 196`), do meio ambiente (`CF, art. 225`) e da precaução. |
| **Bens Usados, Restrições ONU e Jogos de Azar (`Portaria SECEX nº 249/2023`)** | **Bens de consumo usados (`art. 35`):** importação não autorizada em regra (incluindo partes/peças), excetuados bens recebidos em **doação** sem fim comercial por entes públicos ou entidades educacionais/científicas/beneficentes de utilidade pública, herança, remessas sem valor comercial, **veículos com mais de 30 anos** para fins culturais/coleção, automóveis adaptados de PcD em mudança, bens culturais e veleiros de esporte/turismo. **Bens de capital usados (`arts. 29 e 30`):** sujeitos a licenciamento não automático pelo **DECEX/SECEX**, deferido apenas quando **não houver produção nacional** de bem idêntico ou capaz de atender aos fins *(bens de capital novos seguem importação regular, exigindo exame de similaridade apenas para isenção/redução fiscal, `RA, arts. 190 a 209`)*. Sujeitam-se ainda a controle as restrições do **Conselho de Segurança da ONU** (`art. 21, IV`) e é proibida a importação de **máquinas eletrônicas programadas** para jogos de azar (`DL nº 3.688/1941, art. 50`, configurando contrabando). |

---

### Naufrágio/Acidentes, Abandono e Avaria, Extravio e Acréscimo (`RA, arts. 639 a 672`)

* **Salvados de naufrágio e outros acidentes (`arts. 639 a 641`):** mercadorias em viagem internacional (ou nacional sob **trânsito aduaneiro**, `art. 639, § 1º`) lançadas às costas, praias, águas territoriais ou solo por naufrágio, sinistro ou pouso de emergência devem ser encaminhadas à unidade da RFB mais próxima, que notificará o interessado para despachá-las em **60 dias** mediante prova de propriedade/posse, sob pena de abandono (`art. 640`, só modificado por ação judicial quanto aos salvados). Quem entregar a mercadoria à RFB faz jus a **gratificação de 10%** do valor da venda em hasta pública (`art. 641`).
* **Abandono de mercadoria e de veículo (`arts. 642 a 648` e `731`):**
  * **Prazos de abandono por falta de início/retomada do despacho (`arts. 642 e 644`):** **90 dias** da descarga em Zona Primária ou do aviso de chegada de remessa postal no regime comum (`acima de US$ 3.000,00`), bem como para Administração Pública direta/autarquias, missões diplomáticas/consulares/organismos internacionais e remessa no `RTS` caída em refugo com instrução de não devolução (`art. 644`, casos que **não configuram dano ao Erário**, `§ 4º`, comunicando-se o órgão público para regularizar em **30 dias** antes de representação ao MP, `§ 2º`); **45 dias** após esgotado o prazo no entreposto aduaneiro, após os **75 dias** de permanência em recinto de Zona Secundária (`total de 120 dias`) ou da chegada de **bagagem** acompanhada/desacompanhada; **60 dias** da notificação de naufrágio/acidente (`art. 640`) ou de **interrupção do despacho** por ação/omissão do importador (`art. 642, § 1º, II`); e **30 dias** da ciência da relevação do perdimento ou do reconhecimento do direito de despachar (`art. 642, § 1º, I`), da não retirada de bem arrematado em licitação, da falta de pagamento de multa em reexportação de admissão temporária ou no âmbito do **RTU** (`art. 644, § 1º`).
  * **Início antes do perdimento e comunicação do depositário (`arts. 643, 645 e 647`):** nas hipóteses do `art. 642`, **antes de aplicada a pena de perdimento**, o importador pode iniciar o despacho pagando tributos com juros/mora e despesas de armazenagem (`art. 643`; nas do `art. 644`, exceto `RTU`, enquanto não consumada a destinação mediante indenização prévia, `art. 645`). Esgotados os prazos, o depositário deve comunicar a RFB em **5 dias**, sob pena de o **FUNDAF** custear a armazenagem apenas até o fim desse quinquídio (`art. 647`).
  * **Veículo abandonado (`arts. 648 e 731`):** considera-se abandonado o veículo de passageiro ou carga, em viagem doméstica ou internacional, quando não recolhida em **45 dias** (da aplicação ou da ciência da improcedência da impugnação) a multa do `art. 731` (`R$ 15.000,00`, ou `R$ 30.000,00` em reincidência do mesmo veículo ou modificação estrutural para ocultação).

#### Avaria, Extravio, Acréscimo e Tráfego de Cabotagem

*(Nota: a antiga **Vistoria Aduaneira** dos `arts. 650 a 657` foi **revogada pelo Decreto nº 8.010/2013**, apurando-se faltas e excessos na **Conferência Final do Manifesto de Carga**, `RA, art. 658` — no último porto em granéis marítimos para múltiplos portos nacionais, `art. 659` — ou no curso do despacho).*

* **Avaria (`arts. 89, 110, II, 112, parágrafo único, e 649, I e parágrafo único`):** qualquer prejuízo à mercadoria ou a seu envoltório (sendo **total** quando acarretar sua descaracterização). A **pedido do interessado**, o valor aduaneiro é reduzido proporcionalmente ao prejuízo (`art. 89`), cabendo restituição do imposto pago a mais independentemente de prévia indenização pelo causador (`art. 110, § 1º`), devendo o **protesto** ser apresentado antes da saída do recinto, salvo inequívoca demonstração aceita pela autoridade (`art. 112, parágrafo único`).
* **Extravio (`arts. 72, 110, II, e 649, II, a 666`):** toda e qualquer falta de mercadoria, **ressalvado erro inequívoco ou comprovado de expedição** (`art. 649, II`). Considera-se entrada no território aduaneiro para fins de fato gerador (exceto **malas e remessas postais internacionais**, `art. 72, § 2º`), exigindo-se do responsável os tributos e multas por **lançamento de ofício em auto de infração** (dispensado se o importador ou responsável assumir espontaneamente o pagamento, `art. 660, § 2º`), **sem considerar isenção ou redução** que beneficiasse a mercadoria e aplicando a **alíquota mais elevada** se dados imprecisos admitirem mais de uma NCM (`art. 665, §§ 2º e 3º`).
  * **Responsáveis fiscais (`arts. 660 a 664`):** o **transportador** até a conclusão da descarga (inclusive por substituição pós-embarque, indícios de violação na descarga ou peso/dimensão inferior ao conhecimento/manifesto, `art. 661`) e o **depositário** após a descarga sob sua custódia (presumida se recebeu volumes sem ressalva ou protesto, `art. 662, parágrafo único`, alcançando autarquias/empresas públicas e concessionárias/permissionárias, `art. 663`). Exclui-se a responsabilidade por **caso fortuito ou força maior**, mas protestos formados a bordo de navio ou aeronave só produzem efeito se **ratificados pela autoridade judiciária** (`art. 664, parágrafo único`).
* **Acréscimo e Cabotagem (`arts. 649, III, e 669 a 672`):** **acréscimo** é qualquer excesso de volume ou mercadoria em relação ao manifesto. Na **cabotagem** (transporte entre portos e aeroportos nacionais, `art. 669`), mercadorias nacionais ou nacionalizadas destinadas ao mercado interno **não podem ser depositadas em recinto alfandegado**, salvo autorização especial da autoridade aduaneira (`art. 670`).

| Tributo na Importação a Granel | Extravio / Quebra de até `1%` | Extravio / Quebra **superior a `1%`** | Base Legal (`RA`) |
| :--- | :--- | :--- | :--- |
| **Imposto de Importação (`II`)** | Não exigido | **Exige-se sobre TODO o extravio** *(perde-se a tolerância de `1%`)* | `Art. 72, §§ 3º e 4º` |
| **IPI-Importação** | Não exigido | Exige-se **somente sobre o que exceder `1%`** | `Art. 238, §§ 3º e 4º` |
| **PIS/Pasep e Cofins-Importação** | Não exigido | Exige-se **somente sobre o que exceder `1%`** | `Art. 251, § 2º, II, e § 3º` |"""

SEC07_CALLOUTS = [
    {
        "title": "Embarque Antecipado vs. Despacho a Posteriori na DU-E",
        "type": "warning",
        "text": "Não confunda as duas situações especiais de exportação (IN RFB nº 1.702/2017): no Embarque Antecipado (art. 96, como granéis aquaviários sem contêiner), a DU-E é registrada ANTES do embarque (sem NF) e desembaraçada depois; já no Despacho a Posteriori (art. 102, como consumo de bordo, energia elétrica e loja franca), o próprio registro da DU-E ocorre APÓS a saída efetiva da mercadoria do País.",
    },
    {
        "title": "Proibições Absolutas, ADPF 101/STF e Bens de Capital Usados",
        "type": "warning",
        "text": "São vedadas a importação de pneus usados ou remoldados (constitucionalidade firmada pelo STF na ADPF 101), de resíduos sólidos perigosos/rejeitos mesmo para reciclagem ou reuso (RA, art. 636-A), de DDT (art. 619-A) e de máquinas caça-níqueis. Já bens de capital USADOS admitem licença não automática do DECEX/SECEX quando inexistir produção nacional (Portaria SECEX nº 249/2023, arts. 29 e 30).",
    },
    {
        "title": "Pegadinha Clássica: Quebra a Granel Superior a 1% (II vs. IPI e PIS/Cofins)",
        "type": "info",
        "text": "Até o limite de 1%, a quebra/diferença em carga a granel não gera cobrança tributária. Porém, se a falta superar 1% (ex.: 1,5%), no Imposto de Importação perde-se a tolerância e cobra-se sobre a totalidade da falta (1,5% — RA, art. 72, § 4º), enquanto no IPI-Importação e no PIS/Cofins-Importação cobra-se apenas sobre o excedente a 1% (0,5% — arts. 238, § 4º, e 251, § 3º).",
    },
]

SEC07_MERMAID = """flowchart TB
    inicio["Fluxo da DU-E no Portal Único"] --> acd["01 · Registro e ACD<br/>Fim da espontaneidade"]
    acd --> risco["02 · Gestão de Riscos<br/>Verde, Laranja ou Vermelho"]
    risco --> des["03 · Desembaraço na Unidade de Despacho<br/>Autoriza embarque ou fronteira"]
    des --> emb["04 · Trânsito se cabível e Embarque<br/>Evento CCE na Unidade de Embarque"]
    emb --> avb["05 · Averbação do Embarque<br/>Confirma saída e envia evento SPED"]"""

proposed = []
for sid, md, callouts, mm in [
    ("controle-aduaneiro-de-mercadorias-sec-05", SEC05_MD, SEC05_CALLOUTS, SEC05_MERMAID),
    ("controle-aduaneiro-de-mercadorias-sec-06", SEC06_MD, SEC06_CALLOUTS, SEC06_MERMAID),
    ("controle-aduaneiro-de-mercadorias-sec-07", SEC07_MD, SEC07_CALLOUTS, SEC07_MERMAID),
]:
    base = targets[sid]
    proposed.append(
        {
            "section_id": base["section_id"],
            "topic_id": base["topic_id"],
            "title": base["title"],
            "sort_order": base["sort_order"],
            "content_unit_id": base["content_unit_id"],
            "stable_key": base["stable_key"],
            "content_markdown": md,
            "callouts": callouts,
            "mnemonics": base["mnemonics"],
            "flashcards": base["flashcards"],
            "mermaid_mindmap": mm,
            "quant_charts": base.get("quant_charts", []),
        }
    )

with open(os.path.join(folder, "proposta.json"), "w", encoding="utf-8") as f:
    json.dump(proposed, f, ensure_ascii=False, indent=2)
    f.write("\n")

print("Generated proposta.json with", len(proposed), "sections.")
