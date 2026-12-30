# Questões vinculadas a várias provas ou cargos

Conferência local: 30/12/2026. Escopo: esquema versionado, contrato de importação e consultas do site. Este diagnóstico registra a situação encontrada antes das alterações de catálogo da tarefa de provas; a implementação entregue deve ser conferida no controle principal. Nenhum acesso remoto, leitura de credenciais ou alteração de aplicação/banco foi feito para produzir esta análise.

## Conclusão

O modelo atual não oferece vínculo estruturado de uma mesma questão com várias provas/cargos. Cada linha de `questions` guarda um único conjunto de banca, órgão, cargo e ano. Não há entidade canônica de prova/caderno nem tabela de associação questão–prova nas migrations examinadas.

Uma questão pode pertencer a vários tópicos, disciplinas e subtópicos. Esses vínculos são de classificação do conteúdo e não representam suas ocorrências em provas.

Há liberdade para armazenar dados adicionais em `source_metadata`, mas isso não cria vínculos validados, pesquisáveis e apresentados pelo fluxo atual. Escrever vários nomes no texto de `position_name` também não produz cargos independentes.

## Evidências

Os caminhos e linhas abaixo são relativos à raiz deste projeto e registram o código conferido durante a análise.

| Camada | Evidência | Consequência |
| --- | --- | --- |
| Esquema | `supabase/migrations/029_create_questions_module.sql:98`: criação de `questions`; `external_id` é único; `exam_board`, `institution`, `position_name` e `exam_year` são valores simples. | Uma linha tem somente um conjunto desses metadados. |
| Classificação | `029_create_questions_module.sql:142` e `:157`: `question_discipline_relations` e `question_topic_relations`; `047_create_question_subtopics_and_hierarchy.sql:21`: `question_subtopic_relations`. | A associação múltipla existente atende à classificação, não a provas/cargos. |
| Tipos da aplicação | `src/types/database.ts:166`: `QuestionRow` reproduz os campos simples e `source_metadata: Record<string, unknown>`. | O contrato tipado não prevê coleção de ocorrências em provas. |
| Contrato de importação | `scripts/lib/question-import-contract.mjs:30`: `questionImportItemSchema` exige os mesmos campos simples; `source_metadata` é um objeto genérico; `:74` define `pro-questions/v1`. | Não há lista validada de provas, cargos ou ocorrências. |
| Transformação de entrada | `scripts/lib/question-import-contract.mjs:153`: `transformReviewedQuestion` transforma um `orgao`, um `cargo`, uma `banca` e um `ano` no conjunto simples de cada questão. | O produtor usado por esse caminho também não monta vínculos múltiplos. |
| Importação no banco | `supabase/migrations/031_add_atomic_question_import.sql:26`: `question_import_items` relaciona lote e questão; `:154` inicia o processamento dos itens; o trecho seguinte procura por `external_id`, compara `source_content_hash` e insere uma linha com aqueles campos simples. | Participar de vários lotes é rastreabilidade de importação; não equivale a pertencer a várias provas. |
| Reimportação | `031_add_atomic_question_import.sql:168`: identidade existente com hash diferente causa erro; hash igual reutiliza a linha. | Reimportar a identidade com metadados diferentes não acrescenta uma segunda prova. Identidades diferentes podem criar linhas distintas com conteúdo equivalente, sem associação canônica entre elas. |
| Evidência editorial | `scripts/questions-workflow/gate.mjs:88`: um registro editorial verifica `origin.exam_id`, código, caderno e número do item contra seu gabarito. | Existe evidência de origem por registro editorial; ela não constitui tabela de provas nem associação múltipla consumida pelo site. |
| Consulta de questões | `supabase/migrations/051_normalize_boards_and_review_filter.sql:35`: `list_questions_filtered_v2` recebe busca, banca, ano e classificações; `:230` monta uma resposta com os campos simples, enunciado e alternativas. | Não há parâmetro de identidade exata de prova ou coleção de ocorrências. A busca textual de órgão/cargo pode localizar conteúdo mais amplo. |
| Catálogo observado | `src/app/dashboard/questoes/page.tsx:100` consulta a RPC de questões com limite 20 quando abre Provas; `src/app/dashboard/questoes/exams-catalog.mjs:17` agrupa as questões recebidas por banca/órgão/cargo/ano e identificador de origem quando reconhecido. | Trata-se de agrupamento dos itens carregados, sem vínculo persistente de prova. A numeração de cadernos calculada no agrupamento não é um identificador oficial. |

## Situação inicial: havia catálogo completo somente com metadados?

No início da tarefa, não foi encontrada uma consulta que entregasse o catálogo completo de provas e suas questões sem percorrer a listagem de resolução. As evidências abaixo descrevem esse ponto de partida, anterior à solução de catálogo feita na tarefa principal.

- `from("questions").select(...)` com a sessão comum não é uma alternativa autorizada pelo esquema local: `029_create_questions_module.sql:943` revoga todos os privilégios de `PUBLIC`, `anon` e `authenticated` nas tabelas editoriais, inclusive `questions`. A tabela possui RLS ativada (`:914`) e não tem política de leitura editorial para esse papel. O acesso administrativo não deve ser levado ao navegador para contornar essa proteção.
- `list_question_filters`, em `051_normalize_boards_and_review_filter.sql:358`, permite execução por `authenticated`, exige usuário e acesso ativo, e agrega disciplinas, tópicos, subtópicos, bancas e anos. Não retorna órgãos, cargos, provas, cadernos nem pares completos de metadados. Portanto não resolve o catálogo de provas.
- `list_questions_filtered_v2` também exige sessão e acesso ativo. A consulta pagina de 1 a 20 questões por chamada (`051:68`) e a resposta contém enunciados e alternativas. O `projectExamPage` observado remove esses campos da projeção, mas a consulta anterior já os carregou; não é uma consulta de metadados na origem.
- Mesmo percorrer todas as páginas dessa RPC exige considerar as preferências do usuário: a página inicial usa `p_include_hidden: false`. Assim, seu conjunto de resultados não deve ser anunciado como inventário integral de todas as questões publicadas.

## Sugestão futura, sem implementação nesta tarefa

1. Criar entidade própria de prova/caderno e associação de ocorrências da questão. Cada ocorrência deve registrar prova/cargo, caderno ou versão, número original, fonte e demais dados que variam na aplicação. Manter a questão canônica separada da ocorrência evita duplicar conteúdo e permite um mesmo item em vários cargos. Diferenças de alternativas, gabarito ou anulação exigem decisão editorial antes de reunir ocorrências sob uma identidade.
2. Atualizar em conjunto o produtor, o contrato versionado, a importação, os tipos e as consultas. Acrescentar vínculos de forma idempotente e testar reimportação, várias ocorrências e isolamento de acesso. Não deduzir equivalência entre questões apenas por texto igual nem tratar identificadores editoriais de origens diferentes como prova de identidade.
3. Disponibilizar RPC estreita de catálogo de provas, com autenticação e acesso ativo, retornando apenas identidade/metadados e contagens; consultar as questões ao escolher uma prova. Isso permite catálogo completo sem transferir enunciados e alternativas para montar os grupos. Até existir essa estrutura, uma RPC agregada dos campos simples pode oferecer um catálogo de grupos de metadados, desde que seja descrito como tal e não prometa identificar provas oficiais com precisão.

## Verificação e limites

- Conferidos esquema e privilégios nas migrations locais até a numeração presente no checkout, contrato Zod, importador SQL, tipos e chamadas do catálogo.
- Busca local por tabelas/associações de provas e identificadores `exam_id` não encontrou suporte persistente de vínculo múltiplo no esquema versionado. Os `exam_id` encontrados em scripts editoriais não alteram essa conclusão.
- Revisados o texto e os caminhos citados deste relatório. Não houve mudança de comportamento que exigisse lint, compilação ou build.
- Não testados: estado efetivamente aplicado do banco remoto, dados reais e permissões remotas. A conclusão descreve o código local, não certifica que todas as migrations estejam aplicadas em produção.
- Não criada migration, não alterado contrato, não realizado commit ou push neste subtrabalho.
