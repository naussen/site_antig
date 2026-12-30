# Revisão de preferências e provas anteriores

Quatro agentes SOL 6.1, esforço leve ou médio. Seis itens revisados e aprovados após integração.

1. Destino PRO Questões em metadados da conta para respeitar a restrição atual de start_module. Apenas rotas conhecidas. Link direto válido continua prioritário.
2. Disciplinas persistem sem redirecionamento. Testadas gravação, recarga e separação entre dois usuários simulados, inclusive entrada pelo login com sessão ativa.
3. Busca em metadados de todos os cadernos identificados. A busca geral continua textual, normaliza espaços e permite levar o termo para as provas. Testes em páginas curtas, ocultação individual, conteúdo não publicado e expressões como auditor fiscal.
4. Seis atalhos escolhidos por relevância conforme o pedido. Sem estimativa de volume de buscas.
5. Índice por identificador de origem, órgão, cargo, ano e banca, com números originais. Cadernos sem origem reconhecida não são agrupados por suposição. A URL usa uma questão de referência e pode deixar de funcionar se ela ficar oculta ou indisponível. Catálogo local de 28/12 com 1.025 questões, 15 cadernos, seis para auditor, cinco para auditor fiscal com 346 itens. No Chrome, verificado índice de 74 questões distintas, retorno e busca preservada.
6. Diagnóstico do banco versionado em VINCULOS.md. Sem mudanças no banco ou no importador.

## Verificações
Release com 390 testes aprovados, conteúdo 50, API 3. Tipos, compilação webpack e lint aprovados com 13 avisos prévios. Sem novos pontos de HTML inseguro. Auditoria das dependências de produção sem vulnerabilidades. Teste em Chrome com dados locais e 24 combinações de quatro telas em 360 e 1366 px, três temas, sem excesso horizontal.

## Limites
Quatro testes administrativos omitidos por falta de credenciais, um por ausência do ambiente local com PDF TJSP. Não houve login real no Google nem inspeção do banco remoto. Conferir em conta real a cobertura de identificadores antigos e latência em catálogos maiores. Leitura de metadados no servidor após validar acesso, com filtro de publicação e ocultação pelo ID da sessão. Sem cliente administrativo, a consulta alternativa usa a função autenticada paginada, potencialmente mais lenta.

## Arquivos
Consultar `git diff 2b1fa87..HEAD`.

- `CHANGELOG.md`
- `docs/controle/2026-12-30-provas/CONTROLE.md`
- `docs/controle/2026-12-30-provas/VINCULOS.md`
- `src/app/actions/dashboard-preferences.ts`
- `src/app/auth/callback/route.ts`
- `src/app/dashboard/configuracoes/page.tsx`
- `src/app/dashboard/configuracoes/preferences-form.tsx`
- `src/app/dashboard/questoes/exam-loader.ts`
- `src/app/dashboard/questoes/exam-search.mjs`
- `src/app/dashboard/questoes/exam-suggestions.tsx`
- `src/app/dashboard/questoes/exams-browser.tsx`
- `src/app/dashboard/questoes/exams-catalog.mjs`
- `src/app/dashboard/questoes/page.tsx`
- `src/app/dashboard/questoes/provas/[id]/page.tsx`
- `src/app/dashboard/questoes/questions-client.tsx`
- `src/app/login/page.tsx`
- `src/lib/user-start-page.mjs`
- `tests/dashboard-preferences-action.test.mjs`
- `tests/dashboard-preferences-ux.test.mjs`
- `tests/exam-loader.test.mjs`
- `tests/exam-page.test.mjs`
- `tests/exam-search.test.mjs`
- `tests/exam-suggestions.test.mjs`
- `tests/questions-home-catalog.test.mjs`
- `tests/user-start-page.test.mjs`
- `docs/controle/2026-12-30-provas/REVISAO_EXTERNA.md`

## Integração final com a main de 2b1fa87
O primeiro envio encontrou três commits remotos. Integração sem forçar e com preservação de ambos os históricos. A única sobreposição foi em CHANGELOG.md. A importação adicional inclui lotes v3. O agrupamento usa o identificador da prova em vez da versão do lote. Cadernos com órgão e identificador mas sem cargo ficam separados como “Cargo não informado”.

Amostra ampliada com os metadados locais dos 48 lotes de exportação v3 e do catálogo anterior. As 2.729 questões formaram 49 cadernos sem cruzamento de identificadores. Auditor encontrou 14 cadernos com 824 questões, dos quais nove de auditor fiscal com 546 questões. Os três atalhos judiciários não tiveram correspondência nesse recorte. Não é uma contagem de produção em tempo real.

Verificação pós-integração com 394 testes aprovados e cinco omitidos pelo ambiente. Conteúdo, autenticação da API, lint, tipos e build aprovados. O navegador usou o primeiro recorte, a ampliação foi conferida na lógica de agrupamento e pesquisa.
