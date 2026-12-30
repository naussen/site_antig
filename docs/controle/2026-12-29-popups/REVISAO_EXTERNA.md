# Revisão de notas e realces

Dois agentes SOL 6.1 entregaram os componentes de leitura. A integração do painel usa diálogos com rotas interceptadas. Links diretos e recarregamento mantêm as páginas completas. A lógica de armazenamento, as permissões e o banco foram preservados.

- Notas aprovadas após teste do editor, Escape, reabertura, manutenção da posição e do rascunho na mesma seção, colagem de PNG, salvamento e exclusão. No painel foi verificada a confirmação de descarte em edição.
- Realces aprovados após correção da rolagem na área interna e reconstrução do intervalo de texto após fechar a janela. Testados criação, troca de cor, exclusão, filtros e salto de um ponto distante para o trecho.
- Chrome com dados e serviços simulados em 360 e 1366 px, três temas e quatro janelas. Sem excesso horizontal em 24 combinações. Não foi usada conta real nem armazenamento remoto. Rever especialmente a interação com o teclado virtual em aparelho físico e grandes históricos de notas.
- Testes de release com 359 aprovados, 4 omitidos por falta de credenciais administrativas e 1 por ausência do conjunto local TJSP. Conteúdo 50 e API 3 aprovados. PostgreSQL temporário passou fora do ambiente restrito. Lint sem erros com 13 avisos anteriores, tipos e build webpack aprovados. Auditoria de produção sem vulnerabilidades e sem novos pontos de inserção de HTML inseguro.

## Arquivos
Consultar `git diff 1bbba86..HEAD`.

- `CHANGELOG.md`
- `docs/controle/2026-12-29-popups/CONTROLE.md`
- `src/app/(study)/[topicId]/study-page-client.tsx`
- `src/app/dashboard/@collection/(.)notas/page.tsx`
- `src/app/dashboard/@collection/(.)realces/page.tsx`
- `src/app/dashboard/@collection/[...path]/page.tsx`
- `src/app/dashboard/@collection/default.tsx`
- `src/app/dashboard/@collection/page.tsx`
- `src/app/dashboard/layout.tsx`
- `src/app/dashboard/notas/note-card.tsx`
- `src/app/dashboard/notas/page.tsx`
- `src/app/dashboard/realces/page.tsx`
- `src/components/dashboard/collection-dialog.tsx`
- `src/components/study/notes-panel.tsx`
- `src/components/study/text-highlighter.tsx`
- `tests/reading-highlights-dialog.test.mjs`
- `tests/study-notes-dialog.test.mjs`
- `docs/controle/2026-12-29-popups/REVISAO_EXTERNA.md`
