# Cobertura real de Raciocínio Lógico frente aos tópicos vazios

## Base e limite da análise

- Captura viva fornecida pela coordenação: `leitura-ativa.json`, gerada em **2026-12-04 01:33:43.792 UTC** (2026-12-03, horário de Brasília).
- SHA-256 da captura: `909510af22a57ef4987cbd5e19951151eef85d2946046d396eb904e0c6e49fea`.
- IDs ativos no tópico `raciocinio-logico`: `raciocinio-logico-sec-01` a `raciocinio-logico-sec-06`; todos têm `archived_at = null` e revisão atual identificada na captura.
- Os três tópicos abaixo constam como não arquivados, com `sort_order = null` e sem seções na captura. A fotografia inclui `topics` e `sections`, mas não inclui relações de questões, notas ou progresso. Não fiz consulta independente ao banco; a análise descreve o estado retratado, não atributos que a captura não contém.
- Escopo editorial inferido somente pelo conteúdo dos títulos e componentes. Não foi usado edital como parâmetro e não se conclui qual deveria ser a divisão curricular ideal.

## Matriz assunto → evidência publicada → cobertura

| Tópico vazio / assunto | Seção, trecho ou componente publicado | Cobertura e limite observado |
| --- | --- | --- |
| `proposicoes-e-conectivos-logicos` — conceito de proposição e sentença aberta | `raciocinio-logico-sec-02`, texto integral: proposição declarativa com valor V/F, exemplos, variável livre, quantificação e distinção de perguntas, exclamações, ordens e fragmentos | **Completo** para conceitos introdutórios explicitamente tratados. Não abrange toda a lógica de predicados. |
| `proposicoes-e-conectivos-logicos` — simples/composta e conectivos | `raciocinio-logico-sec-03`, texto: unidade simples, composição por conectivos, exemplos `p ∧ q`, advertência de que verbos não determinam a forma e item CEBRASPE; `raciocinio-logico-sec-04`, tabela e leituras naturais de `¬`, `∧`, `∨`, `⊻`, `→`, `↔`, condição necessária/suficiente | **Completo** para definições e apresentação das relações elementares. O item de prova da sec. 03 é um exercício aplicado pontual; não equivale a uma bateria progressiva de formalização de frases. |
| `tabelas-verdade-e-equivalencias-logicas` — conectivos binários e valores | `raciocinio-logico-sec-04`, tabela Markdown completa para duas proposições e cinco conectivos binários | **Completo** para essa tabela de duas variáveis e os valores listados. |
| `tabelas-verdade-e-equivalencias-logicas` — fórmulas com várias variáveis | `raciocinio-logico-sec-04`, tabela de conectivos binários com P e Q, regra de precedência, fórmula `2^n` e exemplo de 16 linhas para n=4 | **Parcial**: há instrução e contagem de linhas, mas não há tabela construída passo a passo para a fórmula composta apresentada, nem demonstração de equivalência linha a linha. A tabela de duas variáveis não preenche essa lacuna de prática. |
| `tabelas-verdade-e-equivalencias-logicas` — tautologia, contradição, contingência e equivalências | `raciocinio-logico-sec-04`, definições e lista de equivalências usuais (negação do condicional, condicional, De Morgan, contraposição), mnemônicos MANÉ/NEMA e dilema construtivo | **Parcial**: fórmulas e classificações estão expostas, mas não há exemplos resolvidos que calculem coluna final, classifiquem fórmulas ou provem equivalência pela tabela. |
| `estruturas-logicas-e-diagramas-logicos` — proposições categóricas e relações entre conjuntos | `raciocinio-logico-sec-01`, tabela de Todo/Algum/Nenhum, representação, negações e direcionalidade; `raciocinio-logico-sec-05`, texto detalhado das mesmas formas e exemplos | **Completo** em apresentação textual básica das três formas e suas negações. A sec. 01 e a sec. 05 repetem parte relevante do assunto; a repetição não é evidência de variedade de exercícios. |
| `estruturas-logicas-e-diagramas-logicos` — diagramas de conjuntos | `raciocinio-logico-sec-01`, tabela textual “Representação / Relação entre Conjuntos”; `raciocinio-logico-sec-05`, texto sobre inclusão/interseção; nenhum `mermaid_mindmap` nessas duas seções | **Ausente como representação diagramática**: há relações descritas em prosa/tabela, mas a captura não mostra diagrama de Euler/Venn, regiões sombreadas ou exercício resolvido com conjuntos. Não confundir o nome “diagramas” no título da sec. 05 com um componente gráfico efetivamente publicado. |
| `estruturas-logicas-e-diagramas-logicos` — argumento, validade e formas de inferência | `raciocinio-logico-sec-06`, texto sobre validade/contraexemplo, abdução, dedução e indução, com exemplos; `mermaid_mindmap` organiza argumento, premissas, conclusão e formas de inferência | **Parcial** para estruturas de argumento: fundamentos e classificações aparecem, mas o mapa é taxonômico, não diagrama formal de conjuntos ou de todas as regras de inferência. Há exemplos, porém não um conjunto sistemático de exercícios de identificação/avaliação de validade. |

## Repetição versus lacuna de componente

Há sobreposição textual de proposições categóricas entre a tabela da sec. 01 e o texto da sec. 05. Para conectivos, a sequência de operadores aparece no mapa Mermaid embutido no `content_markdown` da sec. 01 e os respectivos valores aparecem na tabela da sec. 04; essa é a repetição observada. Separadamente, o `mermaid_mindmap` da sec. 06 organiza argumento, premissas, conclusão e tipos de inferência; ele não lista conectivos e, portanto, não foi contado como repetição desse conteúdo. A repetição e os mapas existentes não suprem prática de construção de tabelas, provas de equivalência, exercícios de diagramas de conjuntos ou uma representação visual das categorias.

A sec. 04 contém uma tabela de verdade já preenchida; isso é diferente de validar um componente de exercício que peça ao estudante construir e conferir uma tabela. A captura não contém callouts, mnemônicos ou flashcards nas seis seções. O Mermaid da sec. 01 está escrito como bloco no texto (`content_markdown`), não no campo `mermaid_mindmap`; já a sec. 06 possui mapa no campo próprio, com nós de argumento e formas de inferência.

## Identificadores e revisões observados

| ID | Título | Revisão atual na captura |
| --- | --- | --- |
| `raciocinio-logico-sec-01` | Raciocínio Lógico | `01ff6f0a-be65-4ad5-9c4c-4697ce3a2e6f` |
| `raciocinio-logico-sec-02` | Proposições | `c16cf6a7-a791-4153-aa76-d3cad995d719` |
| `raciocinio-logico-sec-03` | Proposição Simples X Composta | `7093969b-f0c4-4454-8f13-2ef3cdf8b14e` |
| `raciocinio-logico-sec-04` | Tabelas Verdade | `d47057b6-c001-4213-bc2d-7d358c099374` |
| `raciocinio-logico-sec-05` | Proposições Categóricas / Diagramas Lógicos | `f5a2c07e-1543-4320-97ee-55833e184848` |
| `raciocinio-logico-sec-06` | Lógica de Argumentação | `8369f6fa-d066-4bee-a33d-b657ee42c08d` |

A matriz descreve somente a cobertura efetiva dos seis registros capturados. Artefatos locais preparados para importação ou prática não foram contados como conteúdo publicado; não se tomou decisão de catálogo, associação ou criação/arquivamento de tópico.