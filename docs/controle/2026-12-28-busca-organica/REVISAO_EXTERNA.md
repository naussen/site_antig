# Busca orgânica e desempenho

Base 2203f5d. Conferir arquivos com `git diff --stat 2203f5d..HEAD`.

## Diagnóstico reproduzível
- Consulta pública “PRO Concursos” entre aspas seguida de resumos questões. Primeiro resultado entre oito retornados na ferramenta de pesquisa. Sem ocorrência do domínio nos 20 resultados de resumos e questões para concursos públicos. A amostra varia e não mede a posição média por buscador. O filtro site isolado trouxe resultados inconsistentes.
- A raiz, robots.txt e sitemap.xml responderam. As 11 URLs do mapa tiveram HTTP 200 e endereços canônicos equivalentes após normalizar a barra final da raiz. Guia preliminar com noindex intencional, mantido fora do mapa.
- Chrome móvel simulado, tela de 390 por 844, densidade 2, três contextos novos sem limitação artificial. Somar transferSize do documento e de performance.getEntriesByType("resource") três segundos após load. Observar largest-contentful-paint desde a navegação. Antes, 313920, 315146 e 316494 bytes. Maior elemento em 4216, 1132 e 1888 ms. Medidas locais sujeitas a rede e cache do servidor.

## Alterações e evidências
- src/app/page.tsx e landing/page.tsx com títulos e descrições alinhados. components/landing/landing-page-content.tsx com caminhos para a amostra e os guias. Promoção preservada.
- src/app/(institutional) com título e metadados educacionais na amostra, roteiro de meia hora e caderno de erros nos guias. Mantida a indicação de texto preliminar onde exigida.
- Layout raiz, layout institucional e components/brand/concursos-logo.tsx com imagem responsiva por tema e ícone otimizado. Menos pré-carregamento de páginas secundárias.
- tests/seo-foundation.test.mjs e CHANGELOG.md. Suíte local com 294 aprovados e 5 não executados pelo projeto, quatro exigem Supabase e um exige PDF. Lint com 13 avisos anteriores, sem erros. TypeScript e build webpack aprovados.
- Chrome nos três temas, 360 e 1366 px, início, amostra e guias. Uma manchete principal por página, JSON estruturado válido, questão interativa funcional, sem rolagem lateral. Sem anúncios, rastreadores ou alterações em login, SMS e dados privados.

## Medição posterior
Maior incerteza na posição por termo, sem acesso ao painel. No Google Search Console, selecionar a propriedade, abrir Desempenho → Resultados da pesquisa e ativar Posição média, Impressões, Cliques e CTR. Filtrar Brasil e separar buscas de marca. Comparar 28 dias antes e depois, por consulta e página. No Bing Webmaster Tools, usar Search Performance com o mesmo recorte. Conferir https://proconcursos.com.br/sitemap.xml nos dois painéis. Sem envio externo em nome do titular.
