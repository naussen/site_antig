# T01 — extrato de produção e conferência autenticada

**Extratos obtidos; conferência individual do leitor parcialmente concluída.** O corte de 28/12/2026 contém **549 cadastros de Resumos, 1.025 questões publicadas e 106 normas publicadas**. Os **373 resumos ativos com conteúdo** foram abertos com a sessão existente, conferindo títulos e identidades das **2.162 seções**. A conferência individual completa das questões e dos integrais do Legis continua pendente; não foi atribuída aprovação às linhas sem essa prova.

Esta continuação atende ao pedido de obter o extrato atual e avançar a leitura autenticada. Preserva o [inventário histórico](T01.md) e o [CSV anterior](T01-CATALOGO.csv). Os totais novos valem **para os instantes registrados da coleta**, não como afirmação permanente de disponibilidade.

## Fontes e cortes

Fonte: sessão administrativa já aberta no Chrome → Supabase → **PRO Resumos → main PRODUCTION → Primary database → SQL Editor**, papel `postgres`. As consultas selecionaram somente campos de conteúdo e agregados, sem identidade de publicadores, alunos, tokens, cookies, notas, tentativas ou dados financeiros. Não foram consultadas chaves nem criadas credenciais. A autorização de leitura veio do pedido de continuação; a restrição anterior a operações remotas de escrita permanece.

| Artefato | Corte UTC | Abrangência e limite |
|---|---|---|
| [Esquema](T01-ATUAL-ESQUEMA.json) | 28/12 às 23:26:24.664319 | Nomes e tipos de colunas de 14 tabelas; não contém valores de colunas pessoais. |
| [Extrato de Resumos](T01-ATUAL-EXTRATO-RESUMOS.json) | 28/12 às 23:46:39.186150 | 549 tópicos; seções não arquivadas, IDs de revisão, hash de texto, comprimento, início de texto e contagens de recursos. |
| [Extratos de Questões e Legis](T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json) | Questões: 28/12 às 23:49:23.502189; Legis: 23:50:58.655793 | Questões `published` com hashes de enunciado, alternativas e explicação, gabarito, disciplina e relações. Legis com UUID de versão, hashes, procedência e totais de fragmentos. |
| [Conferência de Resumos e deploys](T01-ATUAL-LEITOR.json) | Leitores: 28/12 às 23:56:34.398 até 29/12 às 00:05:00.570 | Ainda 28/12 em Brasília. Evidência por tópico/seção, sem dados pessoais. |

**Não é uma exportação integral dos textos de todos os módulos.** É um extrato de identidade, metadados, versões, hashes e trechos iniciais, suficiente para catalogação e comparação do recorte. Não substitui backup, pacote de republicação ou auditoria jurídica. As consultas constam dos próprios arquivos. Cada módulo foi consultado em um único SELECT, mas os três módulos **não compartilham uma transação/fotografia atômica**. Não houve repetição posterior de todo o corte nesta retomada.

Os limites explícitos foram 1.000 tópicos, 10.000 questões publicadas e 1.000 normas; as quantidades exportadas coincidem com `count(*) OVER()` de cada consulta: 549, 1.025 e 106. Isso comprova que não ficaram retidas linhas desses conjuntos por limite de resposta. O papel administrativo permite leitura ampla: **não prova** o isolamento nem as permissões de uma conta de aluno. A leitura do produto foi feita com conta existente, não com aluno sintético nem com dois perfis isolados.

## Catálogo atual reutilizável

- [T01-ATUAL-CATALOGO.csv](T01-ATUAL-CATALOGO.csv): **1.680 chaves únicas**, uma por módulo e ID do corte. Inclui versão/hash e seu alcance, fonte, corte, disciplina, título, URL, estado no banco, situação da conferência e lacunas.
- [T01-ATUAL-DISCIPLINAS.csv](T01-ATUAL-DISCIPLINAS.csv): contagens por disciplina e situação, sem confundir dados da conta com catálogo global.
- [T01-ATUAL-DIFERENCAS.csv](T01-ATUAL-DIFERENCAS.csv): alterações observáveis em relação ao inventário histórico, inclusive questões não pertencentes ao conjunto publicado atual.
- [T01-ATUAL-ANOMALIAS.csv](T01-ATUAL-ANOMALIAS.csv): todos os IDs dos vazios, seções sem texto, prefixos não coincidentes e grupos de enunciados iguais.
- [T01-ATUAL-PENDENCIAS-LEITOR.csv](T01-ATUAL-PENDENCIAS-LEITOR.csv): lacunas por chave, incluindo as 1.025 questões e 106 normas sem prova individual preservada completa.
- [T01-ATUAL-VALIDACAO.json](T01-ATUAL-VALIDACAO.json): totais, hashes dos quatro arquivos brutos, verificações e limitações.
- [Gerador local](T01-atual-reconciliar.py): reproduz os CSVs e a validação sem rede ou credenciais. Exige os pacotes históricos do Legis e a seleção de Questões de 07/12 na estação.

CSV em UTF-8 com BOM, separado por vírgula. No Excel: **Dados → De Texto/CSV → UTF-8 → vírgula**. Para cruzar dados, use `modulo + id_estavel`; o UUID fica em `id_banco`, quando disponível. Fonte jurídica original das normas e fonte das questões permanecem nos extratos vinculados por ID; o campo `fonte` do CSV aponta para essa evidência. Os IDs de revisão por seção estão no extrato de Resumos.

| Módulo | Registros | Situação no corte | Conferência no leitor |
|---|---:|---|---|
| Resumos | 549 | **542 ativos + 7 arquivados**. Ativos: **373 com conteúdo + 169 vazios**. | 373/373 com conteúdo: título e todas as identidades de seção conferidos. |
| Questões | 1.025 | Todas `published`, com gabarito vinculado e explicação `published`. | Catálogo autenticado exibiu 1.025. Prova individual completa não preservada. |
| Legis | 106 | Todas com norma e versão corrente `published`; **98.329 fragmentos**. | Catálogo e CF observados na coleta; sem matriz individual preservada dos 106 integrais. |

Nenhuma linha foi promovida a “publicado conferido” com sentido de **aceite editorial/comercial completo**. Os Resumos preenchidos e as Questões permanecem `publicado pendente`; tópicos vazios/arquivados e Legis permanecem `fora da oferta` candidata. Disponibilidade técnica, correção jurídica e liberação para venda são decisões distintas. Nenhuma norma, questão ou resumo foi retirado da aplicação por esta tarefa.

## Diferenças comprovadas

**Resumos:** o inventário anterior continha 543 IDs; o extrato atual contém esses mesmos IDs e **seis adicionais**, sem ID anterior ausente. Os adicionais são `auditoria-interna-nbc-ti-01`, `direito-tributario-complementos-fiscais`, `impostos-de-competencia-da-uniao`, `pericia-contabil-apenas-itens-gerais`, `planejamento-da-auditoria-nbc-ta-300` e `reforma-tributaria-do-consumo`. Diferenças de contagem e situação por tópico estão no CSV. As 2.008 seções da base histórica e as 2.162 atuais têm cortes diferentes; a diferença de 154 **não equivale** a 154 seções necessariamente novas, pois pode incluir arquivamentos e reorganizações.

**Questões:** os **1.025 UUIDs e IDs externos** atuais coincidem exatamente com a seleção do recibo de 07/12, conferida contra `Z:/PRO/questoes/data/comentarios_v2/backup_publicacao_piloto_pre_apply.json`. Há zero extras e zero ausentes nessa comparação. São 1.025 gabaritos vinculados a alternativa existente e 1.025 explicações publicadas no extrato. Isso não comprova direitos de uso, correção do gabarito ou qualidade jurídica do comentário.

As **1.349 questões de outubro**, as **203 retidas do piloto** e as **1.060 locais sem envio** do inventário anterior não pertencem ao conjunto `published` recuperado agora: **2.612 IDs históricos/locais sem presença nessa seleção atual**. A consulta atual não exportou estados dos não publicados; portanto não é possível distinguir, só com ela, `draft`, `archived` ou registro ausente. O CSV registra exatamente essa limitação. Não somar 3.637 IDs documentais anteriores como acervo disponível.

**Legis:** as 106 versões correntes, hashes canônicos e contagens permanecem iguais ao F4. Além do hash declarado, foi obtido um hash novo dos fragmentos efetivamente lidos no banco, com UUID, chave estável, pai, tipo, referência, ordem, texto literal e normalizado. O gerador local refez a serialização PostgreSQL e comparou com os 106 pacotes de `acervo/corrente`, previamente conferidos pelo SHA-256 de bytes do manifesto: **106/106 idênticos**, **98.329 fragmentos**, zero chaves estáveis duplicadas no corte. A integridade dessa cópia está comprovada novamente; o parecer jurídico G/J continua bloqueando a oferta.

## Leitor autenticado e versões implantadas

O [arquivo de conferência](T01-ATUAL-LEITOR.json) registra **373 aberturas de Resumos**. Em cada uma foram comparados URL, título, ID e título de todas as seções. Não houve perda de seção nesse teste. Das **2.162 seções**, o trecho inicial normalizado do extrato foi encontrado em **2.075**; em **87** não houve coincidência automática. A normalização remove pontuação e parte da marcação; seu resultado é evidência limitada, não comparação integral de bytes ou equivalência jurídica. As 87 ocorrências foram listadas para análise, sem diagnosticar sua causa por suposição. Os recursos de mapas, cartões, imagens e tabelas não receberam aceite completo nesta continuação.

No Chrome existente, o painel mostrava só 30 resumos de Penal Especial porque 36 matérias estavam ocultadas nas preferências. As preferências foram preservadas; os demais tópicos foram abertos por suas URLs. O total global foi apurado pelo extrato, sem usar essa biblioteca pessoal como contagem do acervo.

| Aplicação | Identificação observada na Netlify | Evidência e limite |
|---|---|---|
| Site/Resumos/Questões | Inicialmente `b5b43456c1b42024f2ed3fbc0aec29f73ec2d53e`, deploy `6b32b78c48feac857d91d225`. Durante a coleta passou a **`c2ff263ddcdb9e9ce4e1360c1ba075d97ead00b9`**, deploy **`6b32f4e73d72d3a8ffdb7c35`**, horário registrado 28/12 às 23:46:47.145 UTC. | Às 23:52:51 UTC, o painel identificou `Published deploy` e `Production: main@c2ff263`. As leituras de Resumos começaram depois disso. Não foi feito novo deploy por esta tarefa. Não significa que essa continue sendo a versão ativa após a coleta. |
| Legis | **`f02d5cbdc409f6488e55c80a1ef8abe6a933b069`**, deploy **`6b1a093cf20f9ce3bb09004f`**. | Às 23:51:56 UTC, `Published deploy for pro-legis-mvp`. Confirma a referência G3 para esse instante. |

O SHA do Site encontrado nesta coleta corrige a lacuna do relatório histórico, que só podia comparar recursos públicos com um deploy de 18/12. O estado do código mudou por trabalhos externos durante a execução: esta tarefa preserva as alterações preexistentes e não atribui os novos commits a si.

Em Questões, a coleta anterior abriu a listagem, uma URL filtrada por ID, os cinco cartões da primeira página e o comando **Ver resposta**, sem enviar resposta. Chegou a observar uma resposta do leitor com enunciado/opções e gabarito/comentário, mas o resultado individual ficou apenas na sessão temporária de automação e **não foi salvo como arquivo verificável antes da interrupção**. Por esse motivo, não foi contado como conferência individual concluída. Na retomada, a interface nativa do Chrome voltou a mostrar **Questões 1–5 de 1025**, autenticada.

No Legis, a coleta anterior observou 106 URLs integrais únicas no catálogo e 3.381 fragmentos textuais no integral da CF, com UUIDs expostos pelo leitor. Essa observação também não gerou matriz individual preservada. O extrato administrativo e a igualdade de hash **não substituem** abrir e conferir cada leitor do ponto de vista do aluno.

## Anomalias e pendências exatas

| Achado | Quantidade | Evidência/ação |
|---|---:|---|
| Tópicos ativos sem seções | 169 | IDs completos no CSV de anomalias; permanecem fora da seleção candidata. |
| Seções sem texto | 3 | IDs completos no CSV; vazio confirmado no corte atual pelo comprimento do texto, mesmo existindo seção. |
| Prefixos não coincidentes na leitura | 87 seções | CSV identifica tópico e seção. Conferir texto integral e renderização antes de aceitar equivalência. |
| Enunciados idênticos por SHA-256 | 85 grupos | IDs publicados agrupados no CSV. Duplicação textual exata; não implica duplicidade indevida sem comparar prova, alternativas e gabarito. |
| Questões sem prova individual completa preservada | 1.025 | Todas as linhas Questões do catálogo/CSV de pendências. |
| Integrais legais sem prova individual completa preservada | 106 | Todas as linhas Legis do catálogo/CSV de pendências. |

Não houve vínculo Questões → tópico ausente no universo de 549 IDs examinado. Isso não prova ausência de destino arquivado, sem conteúdo, inacessível à conta ou link embutido quebrado. O extrato não cobre todos os vínculos possíveis da aplicação. Nenhum link quebrado foi “corrigido” com mudança de conteúdo ou permissões.

## Bloqueio da retomada e próximos passos

A sessão de execução do navegador perdeu seu estado após inatividade. Na retomada não havia navegador conectado à extensão; inventário retornou **zero conexões de browser**, embora o Chrome estivesse aberto. A alternativa nativa permitiu observar a listagem autenticada, mas não recuperou a captura estruturada por ID e a comparação de respostas que estavam em andamento. Posteriormente a ferramenta detectou entrada do usuário na janela; as ações nessa janela foram interrompidas. Não foi reativada extensão, alterada configuração do Chrome, copiada sessão ou usado acesso alternativo com credenciais.

O bloqueio afeta **a conferência integral individual dos leitores**, não os extratos já obtidos. Para retomar com rastreabilidade:

1. O responsável mantém o Chrome aberto com a conta de teste autorizada e reconecta a extensão de navegação usada pelo Codex. Não enviar senha, cookie ou token no chat. A reativação da conexão é ação do responsável; não deve alterar acesso, RLS ou assinatura.
2. A partir do CSV de pendências, conferir cada questão por ID, enunciado/opções, **Ver resposta**, gabarito e comentário, sem responder ou marcar estudo. Preservar somente resultados/hash e ID; excluir preferência e histórico da conta das evidências.
3. Conferir os 106 integrais por slug/versão e UUIDs/chaves dos fragmentos; comparar ao extrato. Tratar as 87 seções de Resumos sem coincidência de prefixo por texto integral. Se o corte ou deploy mudar, registrar o novo instante e a diferença, sem reutilizar o recibo como prova atual automática.
4. Prosseguir com T02–T07 para aceites editoriais, segurança e oferta. **Nenhuma publicação editorial, cobrança, gasto ou liberação comercial foi executada.**

## Verificações e Git

Executados: leitura administrativa de conteúdo por SELECT, comparação local de UUIDs/hashes e totais, geração dos CSVs, conferência dos 373 resumos, revisão de links e formatação e revisão de completude. A [validação estruturada](T01-ATUAL-VALIDACAO.json) permite conferir os arquivos brutos e suas contagens. O [controle](../T01-ATUAL-CONTROLE.md) e a [revisão externa](../T01-ATUAL-REVISAO_EXTERNA.md) distinguem itens concluídos e bloqueados.

Não executados: conferência integral individual dos 1.025 leitores de Questões e 106 normas, prova textual integral de Resumos/recursos, teste com conta sintética ou dois usuários, isolamento, nova auditoria jurídica, restauração ou carga. Build, lint e testes da aplicação não se aplicam: a alteração é documental e o script só reconcilia arquivos offline. Não há mudança de aplicação, dependências ou banco. O arquivo `AGENTS.md` apareceu como alteração preexistente durante a retomada e foi preservado fora do stage desta tarefa.

Entrega registrada no commit `c51d8a8`, enviado a `origin/main`, com `[skip netlify]`. O registro posterior de encerramento altera somente este relatório e o controle. A conferência individual bloqueada não foi convertida em aprovação.
