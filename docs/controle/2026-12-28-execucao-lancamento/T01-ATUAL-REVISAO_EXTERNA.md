# Revisão de completude — extrato atual T01

Revisão própria para entrega documental. Não houve revisão independente por outro agente. O controle anterior completo continua em `T01-CONTROLE.md`; esta continuação usa `T01-ATUAL-CONTROLE.md`.

## Pedido e cobertura

| Requisito | Evidência | Resultado |
|---|---|---|
| Obter extrato atual | Dois arquivos `resultados/T01-ATUAL-EXTRATO-*.json`, com consultas e cortes UTC | Obtido por leitura administrativa: 549 tópicos, 1.025 questões publicadas, 106 normas. Extrato de metadados/hashes e trechos; não backup textual integral. |
| Conferência autenticada no leitor | `T01-ATUAL-LEITOR.json`: 373 tópicos e 2.162 seções | Títulos e identidades conferidos; 87 prefixos não coincidentes. Leitura individual integral de Questões/Legis bloqueada, sem aprovação presumida. |
| Identificar versão servida | Painel Netlify registrado em `deploys` do checkpoint | Site mudou durante a coleta para c2ff263; Legis f02d5cb. Não afirmar atualidade depois desses instantes. |
| Reconciliar com o inventário anterior | `T01-ATUAL-DIFERENCAS.csv`, `T01-ATUAL-VALIDACAO.json` | Seis IDs de Resumos adicionais; 1.025 UUIDs e IDs de Questões iguais à seleção 07/12; 106 versões legais com replay integral idêntico. |
| Preservar conteúdo e dados pessoais | Somente SELECT e arquivos de conteúdo/identidade/hash; nenhuma alteração de aplicação | Sem credenciais, sessão exportada, identidade de operador ou dados de estudo nos artefatos. Conta existente não apresentada como sintética. |
| Registrar limites e pendências | `T01-ATUAL.md` e CSV de pendências por ID | Conexão de automação ausente na retomada; controle nativo interrompido ao detectar entrada do usuário. Sem promoção editorial. |

## Arquivos alterados

`resultados/T01.md` recebeu somente aviso de atualização; o inventário histórico e seus CSVs foram preservados. Novos arquivos: controle e esta revisão; relatório `resultados/T01-ATUAL.md`; esquema, dois extratos, checkpoint de leitores, validação, catálogo, diferenças, disciplinas, anomalias e pendências; gerador offline `T01-atual-reconciliar.py`.

Para inspecionar o commit da tarefa, usar `git show --stat <hash informado no relatório final>` e `git show <hash> -- docs/controle/2026-12-28-execucao-lancamento/`. Não usar um diff global desde 8b298b1 como se todas as mudanças fossem desta tarefa: houve trabalho concorrente em main. O `AGENTS.md` não rastreado foi preservado fora do stage.

## Verificações e decisões

- Gerador offline executado; assertivas conferem contagens reportadas, chaves únicas, gabaritos, alternativas, explicações, UUIDs da seleção de Questões e hashes integrais dos 106 pacotes legais. Sem consultas remotas adicionais na validação.
- Catálogo atual: 1.680 chaves; zero liberadas para oferta por esta operação. 169 tópicos ativos vazios e sete arquivados são distintos. As 106 normas publicadas continuam fora da oferta candidata por G/J.
- Igualdade textual de enunciados usa SHA-256 dos bytes e não a comparação normalizada do relatório anterior; não comparar 85 e 383 como redução de duplicações no mesmo universo. O novo corte só inclui as 1.025 questões publicadas.
- Três seções de Tributário continuam sem texto no novo corte. Isso não foi corrigido nesta tarefa.
- Não foram preservados recibos individuais completos de Questões nem de Legis no leitor. A inspeção temporária não foi contada como conclusão de cada item.
- Nenhum dado de estudo foi intencionalmente enviado ou alterado. A navegação pode executar efeitos normais da aplicação; não foi demonstrada ausência absoluta de gravações automáticas.
- Verificação mínima documental: revisão de formatação, links locais e diff. Build/lint/tipos e testes da aplicação não foram rodados porque não houve mudança de aplicação. Não foram ensaiados isolamento, segurança completa, cobrança, carga, restauração ou auditoria jurídica.

## Atenção do revisor posterior

Priorizar as 87 seções sem coincidência de prefixo (57 tópicos); distinguir renderização, recursos e conteúdo antes de diagnosticar causa. Retomar conferência individual das 1.025 questões e 106 integrais após restabelecer a conexão de navegador. Conservar os cortes e explicitar a eventual mudança de deploy. A autorização comercial/editorial não decorre da existência de versão `published`.
