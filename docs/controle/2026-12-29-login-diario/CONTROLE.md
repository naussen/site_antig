# Login Google e segundo fator diário

Base cf0002f. Reaproveitar sessão válida no mesmo navegador por 24 horas desde o TOTP administrativo. Sem alteração de banco, SMS, Google ou permissões.

- [x] Retomar sessão Google validada e respeitar o destino do login.
- [x] Conferir prazo do segundo fator sem dispensar AAL2.
- [x] Testes e revisão antes do envio. Build e TypeScript aprovados, 297 testes e 13 cenários simulados. Ver REVISAO_EXTERNA.md.

Sair, trocar de conta ou perder a sessão exige novo login.
