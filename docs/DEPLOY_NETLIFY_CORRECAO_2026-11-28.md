# Correção do deploy Netlify — 28/11/2026

## Diagnóstico

A captura enviada pelo proprietário mostra o projeto proresumos (repositório site_antig), distinto do aplicativo pro-legis-mvp. A confirmação anterior do deploy do aplicativo Legis não cobria este deploy compartilhado.

Logs remotos recuperados pela conexão de logs utilizada pela CLI oficial do Netlify, com a autenticação existente, confirmaram a mesma falha nos deploys:

- `6b0af1a6a1694ca356811785`, commit `2f2d982`;
- `6b0a5d81330b5332fdd5eb2a`, commit anterior `adc0504`.

Ambos pararam no lint com24 erros de `@typescript-eslint/no-require-imports`, seis em cada um dos quatro scripts CommonJS arquivados em docs/revisoes-resumos (Finanças05–07, Aduaneira Jurisdição01–05, Aduaneira Tributos01–04 e Macroeconomia11–15). Os13 avisos restantes não eram bloqueadores. Os scripts e a configuração de lint são idênticos entre esses dois commits; a migration054 não introduziu essa falha.

## Alteração

Adicionado override restrito a `docs/revisoes-resumos/**/*.cjs` em eslint.config.mjs, reconhecendo o formato CommonJS desses utilitários. Somente a proibição de require foi desativada para esse padrão. As demais regras e a validação do aplicativo continuam ativas; verificação da configuração efetiva confirmou severidade0 nos utilitários e2 no aplicativo.

Nenhuma mudança em código de aplicação, interface, contratos, dependências declaradas, dados, migrations, contas ou credenciais. O pipeline continua executando lint, tipos, testes e build. O deploy correto também inclui os commits anteriores de main que estavam aguardando publicação; eles não foram revertidos ou reaplicados no banco.

## Validação

Checkout isolado com `npm ci` a partir do lockfile; nenhuma alteração em package.json/package-lock.json. `npm run verify:deploy` passou: lint com zero erros e13 avisos existentes, TypeScript aprovado,294 testes encontrados,290 aprovados e4 pulados. Build e resultado remoto registrados no encerramento abaixo.

A primeira reprodução usou temporariamente as dependências compartilhadas do checkout principal e encontrou pacotes locais ausentes; essa condição local não foi tratada como defeito do código. A validação final usa dependências próprias e exatas do lockfile.

Build webpack Next16.4.6 aprovado em checkout limpo de ambiente, sem arquivos.env. A publicação remota será conferida após o push.
