# Backup externo do Supabase

## O que este backup cobre

O procedimento deriva automaticamente das migrations todas as tabelas do schema `public`, exporta o detalhe de cada usuário e suas identidades acessíveis pela Auth Admin API, buckets, objetos do Storage e as migrations versionadas. O pacote é um TAR criptografado com AES-256-GCM. A chave aleatória é protegida pelo DPAPI do usuário Windows que executou o backup.

O destino padrão é a pasta `backups/pro-resumos` ao lado da pasta do repositório. Use `--output` no backup manual ou `-OutputDirectory` no agendamento para indicar outro destino. A retenção padrão é de 30 dias.

Limitações importantes:

- a API não fornece hashes de senha, segredos OAuth, fatores TOTP ou sessões ativas;
- o DPAPI exige o mesmo usuário Windows e, normalmente, o mesmo computador para recuperar a chave;
- guardar o arquivo e a chave apenas no mesmo disco não protege contra perda física do computador;
- a chave portátil opcional usa uma frase de recuperação com no mínimo 20 caracteres; essa frase nunca é salva no backup;
- a verificação automatizada valida descriptografia, integridade, estrutura e contagens;
- o restore local recompõe tabelas públicas, usuários, identidades, buckets e objetos, mas não substitui o backup nativo do Supabase nem recupera os segredos e fatores Auth indisponíveis pela API.

O teste `test:backup` compara o inventário com as migrations. Uma tabela nova não pode ser esquecida silenciosamente, como ocorreu com a primeira versão do módulo Questões.

## Execução manual

```powershell
npm run backup:supabase
```

Para recuperação em outra máquina e cópia automática para um destino externo ou sincronizado, configure somente no ambiente operacional:

```text
PRO_BACKUP_RECOVERY_PASSPHRASE=<frase longa guardada separadamente>
PRO_BACKUP_OFFSITE_DIRECTORY=<unidade externa ou diretório sincronizado>
```

Quando `PRO_BACKUP_OFFSITE_DIRECTORY` estiver configurado, o backup recusa a cópia se não houver chave portátil. A cópia é feita por arquivo temporário, conferida por SHA-256 e somente então renomeada no destino.

No Windows, execute o configurador interativo na raiz do clone e informe a pasta externa existente. Ele não imprime a frase, guarda somente uma cópia protegida pelo DPAPI do usuário atual e reinstala a tarefa agendada com o destino off-site:

```powershell
& .\scripts\configure-supabase-backup-offsite.ps1 -OffsiteDirectory "D:\Backup externo\PRO Resumos"
```

A frase ainda deve ser registrada pelo responsável em um gerenciador de senhas ou suporte físico separado. O arquivo DPAPI local não substitui esse registro, pois depende do mesmo usuário e computador.

O comando lê `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` de `.env.local`, sem imprimir seus valores. Nunca copie essas credenciais para o repositório.

Para verificar e ensaiar a extração de um backup:

```powershell
npm run backup:verify -- --backup "../backups/pro-resumos\ARQUIVO.probackup"
```

O arquivo `.probackup.key.dpapi` correspondente deve estar ao lado do backup. A verificação falha se a autenticação AES-GCM, qualquer hash ou qualquer contagem divergir.

Em outra máquina, use a chave portátil e forneça a frase apenas pelo ambiente do processo:

```powershell
npm run backup:verify -- --backup "D:\backup\ARQUIVO.probackup" --recovery-key "D:\backup\ARQUIVO.probackup.key.recovery"
```

## Ensaio de restauração local

O comando abaixo é destrutivo somente para o projeto Supabase local confirmado. Ele recusa um container sem o nome e o label esperados, nunca aceita URL remota e apaga os dados existentes nesse destino antes da carga:

```powershell
supabase start -x studio,imgproxy,edge-runtime,logflare,vector
npm run backup:restore:local -- --backup "../backups/pro-resumos\ARQUIVO.probackup" --db-container supabase_db_site --confirm-local-project site
```

O ensaio confere hashes do pacote, contagens de todas as tabelas, usuários, identidades, buckets e objetos, valida todas as chaves estrangeiras e executa o gate RLS para assinante, usuário sem assinatura e administrador em AAL1/AAL2. O teste não comprova o login Google ponta a ponta, porque segredo OAuth, configuração do provedor e fatores TOTP não fazem parte do backup lógico.

## Agendamento diário no Windows

Execute uma vez, com o usuário Windows que manterá a chave DPAPI:

```powershell
& .\scripts\install-supabase-backup-task.ps1
```

A tarefa roda diariamente às 03:30 e grava os caminhos do clone no momento da instalação. Depois de mover o projeto, reinstale a tarefa a partir do novo clone com o mesmo nome e os mesmos destinos usados antes. Se o backup externo já estiver configurado para o mesmo usuário Windows e PC, execute o configurador com `-UseExistingSecret` e informe também o caminho original em `-RecoverySecretFile`. Use um caminho disponível para o usuário da tarefa quando ela rodar.

## Recuperação de desastre

Mantenha o `.probackup`, a chave `.key.recovery` e o `.summary.json` em armazenamento externo versionado. Guarde a frase de recuperação em local diferente. A chave DPAPI pode continuar local para restaurações rápidas, mas não deve ser a única forma de recuperação.

Use `docs/RUNBOOK_RECUPERACAO_AUTH_RTO.md` para reconstrução do Google OAuth,
reinscrição de MFA administrativo, validação de retorno e medição ponta a ponta
do RPO/RTO. O tempo do comando de restore isolado não equivale ao RTO completo.

Antes de clientes pagantes, habilite backups nativos do Supabase e mantenha o ensaio de restore isolado no checklist de release. O backup lógico não contém segredos OAuth, fatores TOTP, sessões ativas ou hashes de senha e não substitui integralmente o mecanismo nativo.
