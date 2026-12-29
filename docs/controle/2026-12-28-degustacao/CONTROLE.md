# Promoção de lançamento
28/12/2026 · C:\PRO\g2-site-20261226 · base 2eb7e12
## Objetivo e critérios de aceite
Página inicial editorial com amostra, um mês sem cobrança, Google e SMS brasileiro obrigatório para ativar. Impedir nova ativação por número e conta sem alterar pagamentos.
## Mapa e checklist
- [x] tests/launch-trial.test.mjs aprovado · Banco e isolamento entre dois alunos em PostgreSQL local
- [x] 3 testes locais aprovados · API de SMS com limites e verificação vinculada à sessão Google
- [x] landing-page-content.tsx, trial-form.tsx · Página inicial, assinatura e privacidade
- [x] Testes, lint, tipos, build, auditoria e navegador
- [x] Revisão e instruções de ativação em [REVISAO_EXTERNA.md](REVISAO_EXTERNA.md)
## Decisões e pendências
Preservar a cópia Z com trabalho alheio. Mês civil contado da confirmação. Sem SMS pago ou SQL remoto. Outra conta com outro celular não é detectável.
## Log e próxima ação
28/12 · Controle 7661247. Suíte local com 293 aprovados, nenhuma falha, 4 testes de integração Supabase sem credenciais e 1 sem PDF de concurso. Conteúdo 50, API 3, autenticação 11 e pagamentos 21 aprovados. Lint sem erros e 13 avisos preexistentes. Tipos e build webpack aprovados. Auditoria de produção zerada, sem novas inserções inseguras de HTML. Chrome em 375 e 1366 px nos três temas, questão e login com configuração fictícia. POST anônimo recusado.
- [!] Ativação e teste real de ponta a ponta dependem de migração em ambiente autorizado, login e SMS tarifado. Seguir REVISAO_EXTERNA.md em homologação antes de abrir o teste. Até lá, manter a lista de aviso.
