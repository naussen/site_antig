# Revisão das quatro entregas

Base 8768e17 do site. Comparar com git diff 8768e17..HEAD. Aprovação após revisão de cada trabalho de SOL 6.1 com esforço médio.

1. Questões abre Filtros ou Provas anteriores. Links diretos mantêm prioridade. Após a revisão, a listagem separa cadernos pelo identificador de origem e ordena questões por número. A consulta existente retorna lotes de até 20. Os grupos podem ser parciais e o atalho de estudo por filtros pode incluir outros cadernos.
2. Preferências salva a abertura do módulo na própria conta. A página inicial geral do site foi preservada.
3. Constituição fixa, até cinco leis extras. O servidor valida a seleção e o Legis revalida contra o catálogo publicado. Na revisão, incluímos as normas disponíveis somente na leitura integral e eliminamos uma segunda verificação redundante no cliente.
4. Os dois menus autenticados perderam o botão Início. Logos continuam apontando aos módulos. Links públicos foram preservados.

## Arquivos revisados neste projeto
- src/components/navigation/dashboard-navigation.tsx
- tests/questions-ui.test.mjs
- src/app/dashboard/configuracoes/questions-home-action.ts
- src/app/dashboard/configuracoes/questions-home-settings.tsx
- src/app/dashboard/questoes/page.tsx
- src/app/dashboard/questoes/questions-client.tsx
- src/app/dashboard/questoes/exams-browser.tsx
- src/app/dashboard/questoes/exams-catalog.mjs
- src/lib/questions-home.mjs
- tests/questions-home-catalog.test.mjs
- src/app/dashboard/configuracoes/page.tsx
- src/app/dashboard/configuracoes/featured-laws-action.ts
- src/app/dashboard/configuracoes/featured-laws-form.tsx
- src/app/dashboard/configuracoes/featured-laws-settings.tsx
- src/lib/featured-laws-data.ts
- src/lib/featured-laws.d.mts
- src/lib/featured-laws.mjs
- tests/featured-laws.test.mjs
- tests/questions-home.test.mjs

## Verificação
Chrome em cópias isoladas dos dois projetos com serviço de dados simulado. Duas contas fictícias, persistência entre módulos, isolamento, limite de cinco, remoção da seleção, busca, link individual e aplicação de filtros. Vinte e quatro cenários de layout em 360 e 1366 px nos temas claro, escuro e sépia. Sem login Google real, consulta autenticada ao banco de produção ou aplicação de SQL remoto.

Site com 315 testes aprovados e 5 integrações não executadas por falta de credenciais Supabase e material local de prova. Conteúdo 50/50, autenticação de API 3/3. Legis com 116 aprovados. Compilação webpack e TypeScript aprovados nos dois. Lint sem erros, 13 avisos anteriores no site. Auditoria de dependências de produção sem vulnerabilidades.
