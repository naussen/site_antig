# Revisão do painel do aluno

As quatro entregas dos subagentes foram revisadas e aprovadas após integração.

1. Botão reversível em question-card com estado confirmado pela conta e atualização da navegação normal. Testes question-review-button.
2. Lista privada por disciplina principal, em páginas de 20, com resolução e retirada. Testes questions-review-area com dois usuários simulados.
3. Atalho nos dois módulos. Cadernos com 1.025 identificadores distintos em 15 grupos do catálogo de 28/12. Testes weekly-exam-progress e student-panel. Acerto vale 1, erro 3 e marcação acrescenta 2. Plano de 180 minutos como referência. Semana a partir de segunda-feira em Brasília.
4. Painel com janela de seleção, indicadores e atalhos para estatísticas, notas, realces, revisão, erros, configurações, conta e assinatura. Testes dashboard-overview e student-panel. Revisões contam atividades de flashcard concluídas.

## Verificações
- Release com 349 aprovados e 5 omitidos pelo ambiente. Conteúdo 50 e autenticação da API 3 aprovados. Lint com 13 avisos existentes e zero erros. Tipos, compilação webpack, busca por renderização insegura e auditoria de dependências de produção aprovados.
- Chrome isolado com dados fictícios nos três temas em 360 e 1366 px, sete telas sem excesso horizontal. Fluxo de busca, Esc, seleção, retirar marcação, marcar, responder, recarregar e desmarcar na prova. Repetidos fluxo e painel/prova depois de subir a biblioteca e esclarecer o plano semanal.
- Sem conta real ou alteração do banco. Quatro testes administrativos dependem de credenciais Supabase e um do ambiente local com PDF do TJSP. A simulação não reproduz o serviço da rotina semanal, que exibiu os avisos de indisponibilidade esperados.

## Atenção na revisão
Conferir em conta real a disponibilidade atual dos cadernos, alguns parciais, e estatísticas com histórico extenso. Os identificadores são fixos, os itens disponíveis são consultados na resolução. A conta guarda respostas e marcas. O diagnóstico é local por navegador, conta, semana e caderno. Alterações de marcação fora da prova entram no diagnóstico ao revisitar o item. Sem mudança de esquema ou conteúdo jurídico.

## Arquivos
Consultar `git diff baf1015..HEAD`.

- `CHANGELOG.md`
- `docs/controle/2026-12-29-painel-aluno/CONTROLE.md`
- `src/app/dashboard/estatisticas/page.tsx`
- `src/app/dashboard/page.tsx`
- `src/app/dashboard/questoes/prova-semanal/page.tsx`
- `src/app/dashboard/questoes/prova-semanal/progress.mjs`
- `src/app/dashboard/questoes/prova-semanal/weekly-exam-client.tsx`
- `src/app/dashboard/questoes/question-card.tsx`
- `src/app/dashboard/questoes/questions-client.tsx`
- `src/app/dashboard/questoes/revisar/page.tsx`
- `src/app/dashboard/questoes/revisar/review-data.mjs`
- `src/app/dashboard/questoes/revisar/review-questions-client.tsx`
- `src/app/dashboard/realces/page.tsx`
- `src/components/dashboard/dashboard-overview.tsx`
- `src/components/dashboard/discipline-library.tsx`
- `src/components/dashboard/weekly-exam-highlight.tsx`
- `src/lib/student-stats.ts`
- `src/lib/weekly-exams.mjs`
- `tests/dashboard-overview.test.mjs`
- `tests/question-review-button.test.mjs`
- `tests/questions-review-area.test.mjs`
- `tests/student-panel.test.mjs`
- `tests/weekly-exam-progress.test.mjs`
- `docs/controle/2026-12-29-painel-aluno/REVISAO_EXTERNA.md`

## Validação em produção
A versão bdcbde2 entrou no ar com os quatro novos endereços protegidos por login. Release gate aprovado. A execução visual remota identificou duas mensagens de estado no teste de copiar link. O teste agora distingue a confirmação específica e um novo caso verifica a marcação e retirada. Os 29 testes visuais passaram localmente, junto com lint dirigido e tipos.
