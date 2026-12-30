# Questões em vários cadernos

Início em 30/12/2026. Base de implementação `ce7c0b7`.

## Critérios de aceite

- Uma questão mantém a identidade e o histórico em todos os cadernos.
- Cada caderno tem vínculo explícito, número original e índice próprio.
- O catálogo mantém o legado e controla acesso, publicação e preferências por usuário.
- O procedimento editorial é explícito, repetível e verificável sem alterar os importadores.

## Checklist

- [x] Diagnóstico em `VINCULOS.md` e no carregador e índice atuais.
- [x] Estrutura e leitura restrita em `059_link_questions_to_exam_notebooks.sql`, tipos em `src/types/database.ts`.
- [x] Integração em `exam-loader.ts`, `exams-catalog.mjs`, `exam-search.mjs` e na rota de índice. `npx tsc --noEmit` aprovado.
- [x] Cadastro e ativação em `CADASTRO.md`, registro no changelog.
- [x] 32 testes direcionados aprovados, incluindo PostgreSQL com duas contas. Lint, TypeScript, build e navegador local aprovados.
- [x] Revisão item a item e limites em `REVISAO_EXTERNA.md`.

## Próxima ação

Após publicação do código, aplicar a migration 059 e cadastrar os vínculos confirmados pelo procedimento em `CADASTRO.md`. A aplicação remota é uma ação operacional fora desta execução.
