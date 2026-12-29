# Continuação T01 — extrato atual e leitor autenticado
Início: 28/12/2026 | Base: 8b298b1 | Projeto: site-main

## Objetivo
Obter corte atual somente de conteúdo e conferir a leitura autenticada, preservando o inventário histórico. A solicitação atual autoriza leitura do extrato; não autoriza escrita de conteúdo, mudanças de acesso, custos ou publicação.

## Critérios e checklist
| Item | Estado | Evidência |
|---|---|---|
| Ler controle anterior e confirmar main limpa | [x] | 8b298b1, git status sem alterações |
| Localizar sessões disponíveis sem ler credenciais | [x] | Chrome existente abriu leitor e projeto Supabase autenticados; automação isolada sem sessão |
| Identificar implantação atual de Site e Legis | [x] | T01-ATUAL-LEITOR.json: Site mudou b5b4345 para c2ff263; Legis f02d5cb |
| Obter esquema mínimo e extrato autorizado só de conteúdo | [x] | T01-ATUAL-ESQUEMA.json e dois EXTRATO: 549 tópicos, 1.025 questões, 106 normas |
| Conferir contagens e integridade do novo corte | [x] | 549=542 ativos+7 arquivados; 373 com conteúdo+169 vazios; 2.162 seções; 106 hashes integrais Legis iguais ao F4 |
| Conferir leitores autenticados dos itens publicados | [!] | 373 Resumos/2.162 seções identificados; 87 prefixos sem coincidência. Faltam provas individuais integrais de 1.025 questões e 106 normas. Conexão da extensão indisponível, depois entrada do usuário interrompeu controle nativo |
| Reconciliar com T01 por ID e versão | [x] | T01-ATUAL-CATALOGO.csv, DIFERENCAS e VALIDACAO; 106 hashes integrais Legis idênticos, 1.025 UUIDs/IDs iguais à seleção 07/12 |
| Documentar resultados, lacunas e limites de perfil | [x] | resultados/T01-ATUAL.md; T01 histórico aponta ao novo corte; pendências por ID |
| Revisar, verificar, commitar e enviar sem deploy | [x] | Validação aprovada; c51d8a8 enviado a origin/main (f7e7fb7..c51d8a8), [skip netlify]. Pendência funcional individual mantida como bloqueada |

## Decisões
- Não copiar ou exportar sessão, cookies, tokens, credenciais ou dados pessoais.
- Usar sessões existentes pelos controles do navegador; não criar contas nem alterar preferências.
- A biblioteca está filtrada pelas preferências existentes da conta: 30 Resumos de Penal Especial e 36 matérias ocultas. Isso não é o total global.
- Conta existente não será descrita como aluno sintético nem como prova de isolamento entre perfis.

## Pendências
Aceites jurídicos G/J e fechamento editorial permanecem separados da prova de disponibilidade.

## Próxima ação
Com a conexão do navegador restaurada pelo responsável, retomar as 1.025 questões e 106 integrais listados em T01-ATUAL-PENDENCIAS-LEITOR.csv. Conferir as 87 seções sem coincidência de prefixo; não repetir o extrato ou os 373 títulos/IDs sem mudança do corte. Instruções detalhadas no relatório T01-ATUAL.md.

## Log
- Corte Resumos: 28/12 23:46:39 UTC; Questões: 23:49:23 UTC; Legis: 23:50:58 UTC.
- Resumos conferidos até 29/12 00:05 UTC (28/12 em Brasília). Nenhum dado de estudo alterado.
- Consulta conjunta não produziu extrato utilizável; coleta refeita por módulo. A substituição parcial de texto no editor provocou erro de sintaxe, resolvido usando editor vazio por consulta. Nenhuma consulta de escrita executada.
- Arquivos salvos por exportação JSON e editor local; uma cópia temporária criada fora do projeto foi removida somente após igualdade de conteúdo confirmada.

- Retomada: conexão da extensão não disponível (inventário sem browsers); Chrome nativo voltou a exibir catálogo autenticado com 1.025. Entrada do usuário detectada na janela; controle interrompido.
- Extratos e checkpoint validados; catálogo atual de 1.680 chaves, com lacunas sem promoção indevida a aceite editorial.
- Trabalho concorrente detectado em main e AGENTS.md não rastreado; preservar alterações e incluir somente caminhos da tarefa.
- Antes do commit, main avançada por fast-forward de 2eb7e12 para f7e7fb7 (trabalho de degustação de outro fluxo); alterações preservadas sem inclusão no commit T01. O corte desta coleta não é prova dessa versão posterior.
- Entrega documental e extratos enviados em c51d8a8, main. Bloqueio funcional individual permanece explícito; nenhuma liberação comercial.
