# Revisão do login diário

Pedido de uma confirmação por dia na entrada com Google. Comparação por `git diff cf0002f..HEAD`.

A página de login valida usuário, origem Google e identificador da sessão antes de retomar a navegação. O segundo fator próprio do site é administrativo. A verificação exige AAL2 e TOTP na sessão atual, dentro de 24 horas da confirmação. Renovar a sessão não prolonga a janela. O prazo é verificado ao acessar as rotas protegidas, sem cronômetro na tela aberta.

Sair, mudar de conta ou perder a sessão exige nova autenticação. O desafio do próprio Google, o SMS do teste grátis e o banco não foram alterados. Nenhum código, token ou horário de confiança foi salvo pelo site em armazenamento adicional.

## Arquivos

- src/app/login/page.tsx
- src/app/admin/page.tsx
- src/components/auth/admin-login-form.tsx
- src/app/dashboard/layout.tsx
- src/lib/content-access.ts
- src/lib/note-image-access.ts
- src/lib/gamification/server.ts
- src/lib/auth/google-only.mjs
- tests/google-only-auth.test.mjs
- CHANGELOG.md

## Evidências e limites

- Testes da janela de 24 horas, método ausente, inválido, futuro, vencido e nível insuficiente em google-only-auth.test.mjs.
- 13 cenários locais com respostas simuladas do serviço de autenticação. Incluem retorno à assinatura e à preferência do usuário, rejeição de retorno externo, conta divergente e sessão vencida.
- Chrome sem sessão, 24 cenários em 360 e 1366 px, claro, escuro e sépia. Conferidos login, administração, redirecionamento do painel e entrada para o mês grátis.
- 297 testes aprovados, 5 integrações indisponíveis por falta de acesso ao Supabase e material local de prova. Testes de conteúdo e de autenticação da API passaram. Lint com 13 avisos prévios, auditoria de produção sem vulnerabilidades. Nenhum novo ponto de inserção de HTML.
- Sem login real, uso de credenciais ou espera de 24 horas. Conferir na mesma sessão em /resumos/login e /resumos/admin após a confirmação e repetir ao vencer o prazo.
