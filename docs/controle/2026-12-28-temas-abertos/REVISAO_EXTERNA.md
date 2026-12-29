# Revisão dos temas abertos
Base 19b5ac9. Conferir com `git diff --stat 19b5ac9..HEAD`.

## Evidências
- Três páginas próprias em src/app/(institutional)/guias com recortes introdutórios e questões autorais. A conferência automatizada de 28/12/2026 usou a [Lei 9.784/1999](https://www.planalto.gov.br/ccivil_03/leis/l9784.htm), arts. 50 e 53 a 55, e a [Constituição](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm), arts. 5º, 150 e 153. Sem alegação de revisão humana.
- open-guide.tsx, open-guides.mjs, public-request-paths.mjs e seo.mjs limitam a abertura aos caminhos declarados. A inicial e o índice de guias apontam para os três. Sem dados de assinantes, alterações no banco ou divulgação de material pago.
- tests/seo-foundation.test.mjs, CHANGELOG.md e controle atualizados. Chrome com 360 e 1366 px nos três temas. Conteúdo legível, sem rolagem lateral, gabaritos funcionais, endereço canônico e dados estruturados corretos. /resumos/dashboard e /resumos/atos-administrativos enviaram visitantes sem sessão ao login. Sem teste de assinatura real.
- 295 aprovados na suíte e cinco testes sem insumos externos (quatro do Supabase e um de PDF). Conteúdo, autenticação, lint sem erros com 13 avisos antigos, tipos e build webpack passaram. Auditoria de produção sem alertas.

## Acompanhamento
1. No Search Console, selecionar proconcursos.com.br → Desempenho → 28 dias. Ativar cliques, impressões, CTR e posição média. Consultar as abas Consultas e Páginas. Usar o filtro de página contendo /resumos/guias/ para o conjunto e URL exata para cada guia. Comparar com os 28 dias anteriores. A propriedade já tem o [sitemap](https://proconcursos.com.br/sitemap.xml) processado na versão anterior. Verificar a próxima leitura e a inspeção das novas URLs.
2. Bing Webmaster Tools depende do consentimento de login do titular. Após entrar, verificar se a propriedade existe. Se necessário, adicionar https://proconcursos.com.br/ e validar a propriedade pelo método autorizado. Conferir o sitemap em Sitemaps, enviar caso ausente e consultar Search Performance. Não transferir credenciais nem publicar métricas no repositório.
3. Disponibilidade técnica não garante indexação. Conferir a cobertura de cada URL depois do rastreamento e revisar o texto se houver alteração normativa.
