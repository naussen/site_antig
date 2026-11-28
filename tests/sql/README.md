# Integração local PRO Legis

Executar exclusivamente em PostgreSQL descartável, loopback 127.0.0.1:65439, banco vazio. Os scripts não acessam serviços externos. A autenticação e o entitlement são stubs locais para verificar RLS, não substitutos da autorização de produção.

Com psql `-v ON_ERROR_STOP=1`, aplicar nesta ordem:

1. `legis-auto-publication-bootstrap.sql`;
2. migrations canônicas 010, 011 e 012;
3. `legis-auto-publication-setup.sql` (duas fixtures oficiais já existentes; uma versão publicada pelo fluxo anterior e uma em draft);
4. migration 054;
5. `legis-auto-publication.sql`.

O último script recusa endereço/porta diferentes. Verifica publicação atômica, idempotência, rollback integral, preservação de texto e versões anteriores, imutabilidade e isolamento de dois usuários. Resultado em 28/11/2026: `local integration checks passed`.
