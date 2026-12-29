# Controle de homologação local
Base f8924c4, Legis b6e1cb3. Em 29/12/2026, preparar ambiente isolado das jornadas T10 e T11.
- [x] Identificar serviços locais. CLI Supabase disponível, Docker ausente e WSL sem distribuição.
- [x] Isolar e compilar os dois projetos. Oito conferências em Chrome, portas limitadas a 127.0.0.1 e entrada de leitura com POST recusado.
- [x] Preparar serviços e validar perfil de esquema. 51 arquivos exportados, ensaio de PostgreSQL com 500 identidades e três logins executado.
- [x] Registrar os passos em AMBIENTE.md e conferir as referências, os scripts e o estado final do servidor local.
- [!] Homologação integrada bloqueada pelo motor Docker ausente e pela configuração humana do provedor Google de teste. A CLI confirmou ausência do canal docker_engine e o iniciador integrado interrompeu a operação sem Auth.
## Próxima ação
O responsável deve seguir AMBIENTE.md a partir de Como liberar o teste autenticado. Revalidar o modo integrado antes de iniciar a carga.
