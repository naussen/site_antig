# Revisão da degustação de lançamento

## Escopo e arquivos
Compare com `git diff 2eb7e12..HEAD`. Em src/app, as páginas inicial e landing compartilham components/landing/landing-page-content.tsx e sample-question.tsx. Login encaminha para dashboard/assinatura, que usa trial-form.tsx. Condições comerciais e tratamento do telefone em termos e privacidade.
O POST api/launch-trial usa lib/launch-config.ts, lib/launch-sms.mjs e sua declaração, types/database.ts e supabase/migrations/056_launch_trials.sql. Testes em tests/launch-trial.test.mjs. Histórico no CHANGELOG e nesta pasta.

## Critérios e decisões
- Promoção de um mês de calendário, no fuso de Brasília. Não pede cartão, não inicia pagamento e não altera assinaturas. Sem data final definida, novas adesões são controladas pela configuração.
- Login Google obrigatório. Apenas celular brasileiro com DDD válido, nove dígitos e início 9. SMS de seis dígitos, associado à conta e à verificação da Twilio. Não permitir outros canais.
- Número e identidade do Google são comparados por referências protegidas por segredo do servidor. A exclusão do perfil desvincula o usuário, preservando a restrição. Duas contas com dois números não identificam a mesma pessoa. Um número reciclado pode exigir atendimento.
- Intervalo de 60 segundos, quatro envios por conta ou destino e teto de 200 envios em 24 horas para o site, cinco tentativas por envio. Rever limites conforme orçamento. Tentativas antigas saem na próxima reserva. Definir ao fim da campanha o descarte dos registros antifraude.

## Ativação pelo responsável
1. No Supabase de homologação, confira o histórico até 055. Abra SQL Editor → New query e revise [a migração 056](../../../supabase/migrations/056_launch_trials.sql). Aplique pelo fluxo de migrações autorizado, primeiro em homologação. Confira acesso pago, bloqueio financeiro e isolamento antes de repetir em produção.
2. No console da Twilio, abra Verify → Services → Create service. Use serviço exclusivo, SMS de seis dígitos, sem troca automática de canal, sem RCS, voz ou WhatsApp. Restrinja as permissões geográficas ao Brasil e ative proteção contra fraude. Confirme os custos antes do primeiro envio. Consulte [envio](https://www.twilio.com/docs/verify/api/verification) e [confirmação](https://www.twilio.com/docs/verify/api/verification-check).
3. No Netlify, abra o projeto → Project configuration → Environment variables → Add a variable. Cadastre somente no servidor TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SERVICE_SID e LAUNCH_TRIAL_HMAC_SECRET (aleatório, pelo menos 32 bytes, exclusivo e estável). Não troque o segredo durante a campanha sem plano de transição. Preserve a configuração administrativa existente do Supabase. Não copie valores para mensagens ou arquivos do projeto.
4. Defina LAUNCH_TRIAL_ENABLED como true apenas no ambiente de homologação. Em Deploys → Trigger deploy, publique esse ambiente. Em /resumos/landing clique em Começar meu mês grátis, entre com Google, tente um fixo, depois um celular válido. Com envio autorizado, confira código errado, correto, reuso com outra conta e data de término. Confira o acesso aos três módulos. Repita a configuração em produção somente após aprovar a jornada e o orçamento.
5. Para suspender novos testes, defina LAUNCH_TRIAL_ENABLED como false e publique novamente. Os períodos já concedidos continuam até o vencimento. A página volta ao aviso por e-mail.

## Evidências e limites
Chrome em 375 e 1366 px, claro, escuro e sépia, sem transbordamento. Questão interativa, login, redirecionamento de rota privada, HTTP 401 sem sessão e amostra conferidos localmente. PostgreSQL em memória com dois usuários e Twilio simulada. Ver registro no CONTROLE.md.
Atenção especial à configuração de canal e país, ao custo dos envios e à retenção das referências após a campanha. Sem SQL remoto, SMS real ou login externo. Validar a versão servida na raiz do domínio depois da publicação.
