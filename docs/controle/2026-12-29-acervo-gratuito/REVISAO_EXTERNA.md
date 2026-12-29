# Revisão final de 29/12/2026

Comparação com 71a14fe em main. O catálogo em src/lib/open-guides.mjs identifica as 30 páginas de src/app/(institutional)/guias. Ver também o índice nessa pasta, landing-page-content.tsx, open-guide.tsx, tests/seo-foundation.test.mjs e CHANGELOG.md.

- 27 novos temas e três resumos revisados. As fontes e os gabaritos estão em [Alterações de conteúdo](ALTERACOES_CONTEUDO.md). A conferência foi automatizada. Recomenda-se segunda leitura por especialista antes de atribuir revisão humana.
- Três destaques na inicial. Dez temas por disciplina e links adjacentes dentro de cada matéria. A prévia de metodologia permanece fora do mapa. Nenhuma alteração de banco ou de acesso ao material pago.
- Chrome local em 360 e 1366 px nos temas claro, escuro e sépia. 192 carregamentos sem transbordamento, com links do índice, endereços canônicos e abertura dos dois comentários em cada guia. Dashboard e tópico privado redirecionaram ao login sem sessão.
- Testes de lançamento com 296 aprovações, cinco integrações omitidas por falta de credenciais do Supabase e material de prova local. Conteúdo 50/50 e autenticação de API 3/3. Lint sem erros e com 13 avisos. TypeScript e build webpack aprovados. Auditoria de dependências de produção sem vulnerabilidades.
- Verificação após publicação pelo mapa do site e pelos endereços públicos. A inclusão no mapa não garante posição nos buscadores.
