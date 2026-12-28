# Revisão de completude — T01

Data: 28/12/2026. Base `b5b43456c1b42024f2ed3fbc0aec29f73ec2d53e`; controle inicial `9f63a86`. Revisão própria; este arquivo é o roteiro para um revisor posterior, não declaração de revisão independente já realizada.

## Pedido e evidência

| Requisito | Estado | Evidência |
|---|---|---|
| Ler regras, plano e preservar o trabalho existente | Conferido | Site-main inicialmente limpa em main; Legis somente lido, alterações anteriores preservadas. |
| Catálogo candidato dos três módulos | Entregue | `resultados/T01-CATALOGO.csv`: 543 tópicos, 3.637 IDs de questões, 106 normas. |
| Identidade, disciplina, título, versão/hash, fonte, data, leitor e estado por item | Entregue com lacunas explícitas | Colunas do CSV, `escopo_hash`, `lacunas` e campo vazio onde não há prova. 75 questões antigas sem disciplina no extrato; Legis sem taxonomia curricular. |
| Consultar implantação, extratos e recibos | Parcial quanto à atualidade | `resultados/T01-HTTP.json`, 1.029 fontes indexadas e relatório T01. Comparação pública com deploys G3. Não houve painel autenticado atual nem extrato de 28/12. |
| Distinguir os quatro estados | Entregue | `T01-TOTAIS.csv`. Zero declarado como publicado conferido atual; publicação histórica não confundida com disponibilidade atual. |
| Totais reconciliados e diferenças | Entregue | `T01-RECONCILIACAO.json`; inclusão do recibo posterior de 1.025 questões de 07/12. |
| Duplicados, vazios e destinos | Entregue no recorte disponível | `T01-ANOMALIAS.csv`; limites de vínculos não exportados e leitura autenticada descritos no relatório. |
| Tabela reutilizável e lista provisória exata sem prova | Entregue | 4.286 linhas com identificador próprio, intervalo por módulo e códigos R/Q/L. |
| Registro no caminho solicitado e separação observado/humano pendente | Entregue | `resultados/T01.md`, procedimento numerado para responsável autorizado. |
| Sem publicação, banco remoto, gastos, cobranças ou convites | Preservado | Somente arquivos documentais e gerador offline. HTTP público apenas. Commit documental com supressão de deploy. |
| Verificação proporcional e regras de Git | Conferido antes do commit | Gerador executado com assertivas; CSV/JSON, somas, fontes, URLs, links Markdown e diff revisados. Main à frente do remoto apenas pelo controle inicial. |

## Arquivos e inspeção

Arquivos desta tarefa: `T01-CONTROLE.md`, este roteiro e `resultados/T01*`. Nenhuma alteração de aplicação, dependência, banco, conteúdo jurídico, configuração pessoal ou do Legis. Para ver o diff completo após o commit: `git diff b5b4345..HEAD -- docs/controle/2026-12-28-execucao-lancamento/`. O controle anterior que elaborou os prompts permanece intacto.

## Decisões e áreas de menor confiança

- Catálogo é união documental por chave, não fotografia atual. Os 2.374 registros de questões com publicação histórica não são 2.374 questões simultaneamente ativas. O recibo mais recente registra 1.025, mas não foi revalidado remotamente.
- Hash de pacote local ou fonte não prova comentário publicado atual. Datas de corte e de conferência foram separadas.
- Resumos usa mosaico dos últimos extratos completos disponíveis por tópico; aceites posteriores, inclusive Administração Pública e Penal Especial, estão registrados sem substituir bytes que não foram recuperados.
- Duplicação por enunciado é sinal para análise, não exclusão automática. Há 383 grupos; 85 alcançam mais de um ID selecionado no piloto histórico.
- O SHA atual dos deploys não foi afirmado sem painel. Legis tem listas de recursos iguais; Resumos difere em um webpack. Isso não autoriza inferir a causa.
- Todas as normas estão fora da seleção por ausência de aceite integral G/J. Nenhuma foi retirada do produto.
- A lista dos 73.163 registros agregados do banco não foi exportada; os 3.637 IDs de Questões são o universo documental recuperado, explicitamente provisório.

## Verificações e limites

Executados: geração offline, assertivas de totais/identidade, hashes de 106 pacotes, 98.329 fragmentos, seleção de 1.025 contida no manifesto de 1.228, chaves únicas, estruturas sem pais/destinos locais ausentes, serialização CSV/JSON e revisão documental. Checagem independente dos arquivos gerados registrada em `resultados/T01-VALIDACAO.json`.

Não executados: testes da aplicação, build/lint/tipos, jornada autenticada, nova consulta de banco, painel de implantação, auditoria jurídica ou revisão independente por outro agente. Justificativas e passos humanos estão no relatório. O gerador usa biblioteca padrão Python e não toca a aplicação. Nenhum resultado pendente foi marcado como aceite atual.

## Atenção do próximo revisor

Conferir especialmente a vinculação por ID do recibo de Questões de 07/12, a ausência de prova atual em todas as linhas, os hashes com alcance local e a diferença entre documento editorial posterior e conteúdo efetivamente extraído. Só promover um item a “publicado conferido” depois de comparar corte atual, versão servida e aceite editorial correspondente.
