# Homologação local para T10 e T11

## Disponível nesta estação em 29/12/2026

[Resumos e questão gratuita](http://127.0.0.1:3210/resumos/amostra) · [Painel](http://127.0.0.1:3210/resumos/dashboard) · [Legis](http://127.0.0.1:3210/legis) · [Suporte](http://127.0.0.1:3210/resumos/suporte)

As cópias em C:/PRO/homologacao-t10-t11 usam os fontes de origin/main do Site f8924c4 e do Legis b6e1cb3. As portas 3210, 3211 e 3212 só escutam em 127.0.0.1. O endereço de entrada 3210 encaminha apenas leituras para os dois processos locais. Use um perfil de navegador separado e permaneça nos endereços locais. Links editoriais externos podem levar a páginas públicas.

O processo de leitura está iniciado. Após reiniciar a estação, abrir o PowerShell em C:/PRO/homologacao-t10-t11 e executar `node iniciar.mjs`. Para encerrar quando iniciado no terminal, usar Ctrl+C. Para encerrar a instância em segundo plano desta entrega, identificar o processo node que escuta na porta 3210 e confirmar que pertence a esta pasta antes de encerrar sua árvore no Gerenciador de Tarefas.

## O que foi comprovado

| Camada | Teste e resultado |
|---|---|
| Aplicações | Instalação a partir dos arquivos de dependências de cada cópia. Site Next 16.4.6 e Legis 16.5.1 compilados em produção com webpack. Chrome em 390 e 1440 px, oito verificações aprovadas, sem rolagem lateral. A amostra corrigiu a questão. Painel e Legis redirecionaram o visitante ao login. Suporte abriu. |
| Banco descartável | PostgreSQL 18.7 com 500 identidades numéricas sintéticas, três logins PostgreSQL e uma seção. Dois alunos ativos gravaram notas distintas e progresso, reconectaram e leram apenas os próprios registros. O terceiro, expirado, recebeu zero seções. O cluster temporário foi encerrado e removido no fim. Para repetir, executar `python -B banco-local.py` nesta pasta de documentação. |
| Serviços Supabase | Projeto local pro-estudo-t10-t11 preparado em C:/PRO/homologacao-t10-t11/servicos, com configuração, 51 arquivos de esquema e testes SQL. A CLI não encontrou o canal docker_engine no Windows. Docker e Podman ausentes, WSL sem distribuição. Inicialização de Auth, PostgREST, Storage e Studio pendente. |

O [ensaio PostgreSQL](banco-local.py) usa estruturas mínimas de Auth e Storage e associa o identificador sintético ao usuário autenticado pelo próprio PostgreSQL. O teste é independente do navegador. Só o comando de teste monta o cluster descartável. O [preparador de serviços](preparar_servicos.py) exporta o esquema do produto sem as estruturas de simulação e recusa sobrescrever uma pasta existente. Requer Python 3.11 ou posterior. O ambiente de leitura usa um endereço local reservado e marcador fictício na compilação.

## Perfil de banco para instalação vazia

A reprodução literal do histórico parou em 039, que exige 95 questões prévias. O perfil local exclui os ajustes de dados históricos 039, 042, 048 e 049 e mantém em 040 somente a definição da função e suas permissões. A definição de 046 impede trocar os parâmetros com valores padrão em 047. O perfil omite a definição intermediária 046 e aplica as versões seguintes, inclusive 050 e 051. Nenhum arquivo de migração original foi modificado. Antes de atualizar a versão de referência, revisar o perfil de exportação, limitado ao histórico 001–056. O esquema foi exercitado em PostgreSQL nativo e ainda requer validação no PostgreSQL 17 do Supabase local.

## Como liberar o teste autenticado

1. O responsável pela estação instala ou ativa um motor Docker local compatível com a CLI Supabase. Se usar Docker Desktop, confirmar as condições de licença, abrir o aplicativo e aguardar o motor iniciar. Usar somente o computador de teste e o contexto Docker local. Confirmar com `docker version` que o servidor responde e que a publicação de portas dos contêineres fica restrita à máquina local.
2. Abrir PowerShell na pasta C:/PRO/homologacao-t10-t11/servicos. Executar `supabase start` e conferir o projeto pro-estudo-t10-t11. Manter os dados de acesso exibidos apenas no host. Conferir Studio em 127.0.0.1:57323 e a API em 127.0.0.1:57321. Executar `supabase test db --local` e conferir o resultado das políticas. Para pausar a pilha, usar `supabase stop` na mesma pasta.
3. O responsável pelas identidades configura um cliente Google exclusivo de testes e o provedor Google do Auth isolado. Cadastrar no cliente o retorno de autenticação do Supabase local, conferir os retornos das aplicações e autorizar somente contas de teste. A regra existente exige identidade Google e sessão OAuth. Separar dois alunos ativos e um expirado. Não enviar segredos pelo chat.
4. Encerrar a instância de leitura antes da troca. As pastas site-integrado e legis-integrado foram separadas para esta finalidade. No PowerShell do ambiente, o responsável disponibiliza a configuração pública de cliente anônimo da instância local na variável de processo PRO_HOMOLOG_PUBLIC_ANON e executa `node iniciar.mjs --integrado` na raiz C:/PRO/homologacao-t10-t11. Usar exclusivamente a configuração pública local. O iniciador verifica a saúde de Auth em 127.0.0.1:57321, recompila as cópias e mantém a origem comum em http://127.0.0.1:3210. A verificação de ausência de Auth foi testada. A inicialização completa desse modo depende do motor local e da configuração do provedor. Confirmar os retornos de login dos dois módulos, os perfis, as notas e a imagem privada. Recursos administrativos e integrações financeiras dependem de serviços de teste próprios. O iniciador não injeta credenciais administrativas.
5. Executar a [matriz T10](../2026-12-28-execucao-lancamento/resultados/T10.md) com serviços externos simulados onde aplicável. Para [T11](../2026-12-28-execucao-lancamento/resultados/T11.md), popular a base isolada com volume representativo e 500 contas de teste, medir as jornadas integradas e repetir as janelas. Não gerar carga em Google, serviços de SMS, provedores de cobrança ou produção.

## Reprodução das cópias

Usar destinos novos e vazios. Exportar com git archive as revisões indicadas de ambos os projetos, incluindo src, package.json, package-lock.json, next.config.ts, postcss.config.mjs e tsconfig.json. No Site incluir public. No Legis incluir fixtures/cf-88-art-5.v1.json. Instalar com `npm ci --prefer-offline --ignore-scripts --no-audit --no-fund` em cada cópia. Para a versão de leitura usar os dois marcadores públicos locais definidos em iniciar.mjs durante `npm run build -- --webpack`. Copiar o iniciador para a raiz do ambiente e executar com Node. Os fontes de trabalho, configurações pessoais e arquivos de acesso ficam fora da exportação.
