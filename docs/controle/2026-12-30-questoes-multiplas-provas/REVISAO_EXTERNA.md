# Revisão de completude

Base para revisão local: `ce7c0b7`. Antes do commit, consulte `git diff ce7c0b7` e os arquivos novos do controle, da migration e dos testes. Depois do commit, use `git diff ce7c0b7..HEAD`.

| Requisito | Evidência |
| --- | --- |
| Conferir separadamente o estado versionado | Diagnóstico anterior em `docs/controle/2026-12-30-provas/VINCULOS.md`, conferido contra a implementação de catálogo em `exam-loader.ts`. |
| Vínculo explícito de uma questão para vários cadernos, com número próprio | Migration 059, tipos em `src/types/database.ts` e teste PostgreSQL em `tests/question-exam-occurrences.test.mjs`. |
| Preservar tentativas, erros e marcações | O índice usa o ID canônico na abertura da questão, e o teste compara tentativas e preferências antes e depois dos vínculos. |
| Catálogo, busca e índice exato | `exam-loader.ts`, `exams-catalog.mjs`, `exam-search.mjs` e `provas/[id]/page.tsx`. Testes passam uma questão por dois índices e verificam número, busca e destino. |
| Acesso e legado | RPC autenticada exige acesso ativo, retorna só metadados de questões publicadas e aplica ocultação por conta. Testes de duas contas, visitante, conta inativa e acesso direto. Respostas de função ainda indisponível preservam o catálogo já existente. |
| Cadastro seguro e ativação | `CADASTRO.md` descreve conferência editorial, chave estável, operação transacional e limites. Os produtores continuam com o contrato atual. |

## Verificações

- 32 testes direcionados do catálogo, busca, índice e PostgreSQL, todos aprovados.
- Suíte geral com 398 aprovados, cinco ignorados por ausência de pré-condições locais, sem falhas. O teste adicional de busca por rótulo foi aprovado na rodada direcionada.
- Lint geral com 13 avisos preexistentes e zero erros. Lint dos arquivos alterados sem avisos.
- TypeScript, build com webpack, testes de conteúdo e autenticação administrativa e auditoria de dependências aprovados. A busca por novos pontos de renderização inseguros não encontrou ocorrências.
- Chromium com servidor Next local e Supabase simulado: busca, dois índices exatos, destino canônico, redirecionamento sem sessão, temas Light/Dark/Sepia, larguras de 320 e 1440 px sem rolagem horizontal.

## Pontos para revisão adicional

- O teste PostgreSQL roda localmente com uma função de acesso e tabelas-base simuladas, validando as permissões, restrições e a consulta real da migration 059.
- Cadernos estruturados têm identidade própria. O cadastro de um caderno já representado no catálogo legado cria outro índice até uma decisão editorial explícita de consolidação.
- A migration e os novos vínculos ainda não foram aplicados em banco remoto.
