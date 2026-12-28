# Controle T01 — inventário candidato
Início: 28/12/2026 | Projeto: Z:/PRO/site-main | Base: b5b43456c1b42024f2ed3fbc0aec29f73ec2d53e

## Objetivo e aceite
Produzir catálogo por item de Resumos, Questões e Legis com procedência e lacunas explícitas. Reconciliar somente universos comparáveis. Sem extrato atual, entregar inventário provisório e identificar todas as linhas sem prova da versão servida.

## Mapa
- Diagnóstico: ../2026-12-28-preparacao-lancamento/PLANO.md
- Resultado: resultados/T01.md
- Evidências locais: docs do site-main; acervo e auditoria do Legis, somente leitura.

## Checklist
| Item | Estado | Evidência |
|---|---|---|
| Ler regras, plano e estado dos repositórios | [x] | main limpa b5b4345; Legis com mudanças preexistentes preservadas |
| Consultar implantação pública e identificar versões/lacunas | [x] | T01-HTTP.json; G3; SHA atual pendente, listas públicas comparadas |
| Localizar e conferir extratos autorizados e recibos | [x] | T01-FONTES.csv; F3/F4; recibo Questões 07/12; sem extrato de 28/12 |
| Catalogar Resumos por ID | [x] | T01-CATALOGO.csv: 543 chaves; 111 versões complementares |
| Catalogar Questões por ID | [x] | T01-CATALOGO.csv: 3.637 IDs; seleção histórica 1.025 |
| Catalogar Legis por ID | [x] | 106 pacotes SHA-256 iguais ao F4; 98.329 fragmentos |
| Reconciliar totais, duplicados, vazios e vínculos | [x] | T01-ANOMALIAS.csv e T01-RECONCILIACAO.json |
| Entregar T01 e tabela reutilizável com linhas sem prova | [x] | resultados/T01.md; todos os intervalos e códigos de lacuna identificados |
| Revisar completude, formatação, links e dados pessoais | [x] | T01-REVISAO_EXTERNA.md; T01-VALIDACAO.json |
| Commit e push em main | [x] | 1127573 enviado a origin/main; saída b5b4345..1127573, com [skip netlify] |

## Decisões
- Catálogo candidato não representa autorização de venda nem alteração da oferta pública.
- Não acessar credenciais ou executar consultas de banco remoto; usar extratos existentes e HTTP público de leitura.
- Não alterar o controle preexistente, que registra a elaboração dos 17 prompts. Esta execução tem controle próprio.

## Pendências e bloqueios
- [!] Extrato atual e leitura de todas as linhas pelo aluno: não disponíveis. Entregue lista provisória exata, conforme alternativa prevista no pedido. Procedimento humano em resultados/T01.md.
- [!] SHA atual dos deploys: painel autenticado não consultado; HTTP e deploys históricos registrados sem inferir versão.
- [!] Liberação editorial: não autorizada nem demonstrada; zero itens promovidos a aceite atual. Normas G/J retidas.
- Publicação editorial, banco remoto, cobranças, custos e convites ficam com responsáveis autorizados.

## Dúvidas jurídicas
Sem alteração jurídica nesta tarefa.

## Próxima ação
Inventário provisório entregue e enviado em 1127573. Obter com os responsáveis as provas atuais descritas em resultados/T01.md antes de promover qualquer linha a publicado conferido; seguir T02–T07 para fechamento editorial.

## Log de encerramento
- 28/12/2026: validação local aprovada; 1.029 fontes reconferidas por hash, 22 links locais existentes, 4.286 chaves únicas.
- 28/12/2026: inventário e relatório no commit 1127573, push em main confirmado. Registro documental de encerramento em commit posterior, também com supressão de deploy.
