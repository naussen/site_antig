# Auditoria de Contabilidade Pública

Conferência em 06/12/2026. O inventário de 18/11 e a navegação no PRO Resumos autenticado mostraram os mesmos cinco tópicos cadastrados e zero seções ativas. O trabalho consistiu em preencher essa lacuna com material original de estudo para concursos. Os cinco identificadores e títulos do catálogo foram preservados.

## Organização do pacote

| Tópico | Seções propostas | Conteúdo revisado |
| --- | ---: | --- |
| Conceitos, Campo de Atuação e Regimes Contábeis | 5 | Objeto, alcance, estatais dependentes, informação de propósito geral e distinção entre competência patrimonial, execução do orçamento e fluxo de caixa. |
| Demonstrações Contábeis Aplicadas ao Setor Público | 8 | Balanços Orçamentário, Financeiro e Patrimonial, DVP, DFC, DMPL, notas explicativas e exercício integrado. |
| Patrimônio Público e Variações Patrimoniais | 5 | Ativo, passivo, patrimônio líquido, inventário, imobilizado, depreciação, recuperabilidade e variações patrimoniais. |
| Plano de Contas Aplicado ao Setor Público | 6 | Finalidade, versões, oito classes, sete níveis, consolidação, atributos e partidas dobradas de mesma natureza. |
| SIAFI e Execução Orçamentária da Despesa e Receita | 6 | SIAFI federal, estágios da receita e da despesa, registros, programação financeira, restos a pagar e despesas de exercícios anteriores. |
| Total | 30 | Dois mapas, 24 quadros de destaque, um mnemônico e questões autorais de Certo ou Errado no texto. |

## Decisões editoriais e fontes

- As NBC TSP revisadas em 2026 aparecem com datas de aplicação, distinguindo o exercício de 2026 dos exercícios iniciados a partir de 2027 e preservando as ressalvas dos textos oficiais. A transição inclui a Estrutura Conceitual (R1), as NBC TSP 11 a 13 (R1) e as NBC TSP 36, 37 e 38. [Catálogo do CFC](https://cfc.org.br/tecnica/normas-brasileiras-de-contabilidade/nbc-tsp-do-setor-publico/) · [CFC sobre a NBC TSP 36](https://cfc.org.br/noticias/cfc-publica-nova-norma-sobre-ativos-mantidos-para-venda-e-operacoes-descontinuadas-no-setor-publico/)
- As demonstrações separam os critérios da Lei nº 4.320/1964, do MCASP e das NBC TSP. A DFC segue a orientação do método direto do MCASP e explica a possibilidade normativa de método indireto para o fluxo operacional. O quadro de atribuições das demonstrações separa resultado orçamentário, patrimonial e superávit financeiro. [Lei nº 4.320/1964, arts. 35, 43 e 101 a 105](https://www.planalto.gov.br/ccivil_03/leis/l4320compilado.htm) · [MCASP, 11ª edição, Parte V](https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1)
- A parte de PCASP distingue o plano de 2026 da edição seguinte já publicada, exemplifica o quinto nível pela contraparte e separa a informação patrimonial, a orçamentária e a de controle. [PCASP por exercício](https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/federacao/plano-de-contas-aplicado-ao-setor-publico-pcasp-1) · [LRF, arts. 50 e 51](https://planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm)
- A parte de execução distingue a Lei nº 4.320/1964 das regras federais específicas do SIAFI e dos restos a pagar. Os exemplos separam o exercício do empenho, a ocorrência do fato gerador e a data do pagamento. [Tesouro Nacional — SIAFI](https://www.gov.br/tesouronacional/pt-br/siafi) · [Decreto nº 93.872/1986](https://www.planalto.gov.br/ccivil_03/decreto/d93872.htm)
- Os exercícios são autorais e ficam no texto com gabarito. O formato de flashcard importável exige procedência verificável de banca, prova e questão.

## Validação em navegador

No site autenticado, a navegação do primeiro ao quinto tópico exibiu os cinco títulos e zero seções. Foram testados os três temas e a largura de 375 px, sem rolagem horizontal da página. O painel de notas abriu e informou que não havia seção disponível. O progresso exibiu 0 de 0. Leitura de seção, flashcards e gravação de nota ou progresso não puderam ser testados no catálogo vazio.

Na prévia local em Chrome, os componentes do site renderizaram as 30 seções nos três temas e em 375 e 1280 px, totalizando 180 verificações aprovadas. Foram conferidos os links das fontes, as tabelas, os mapas e o comportamento quando o diagrama é inválido. O zoom e a abertura e o fechamento do mapa ampliado funcionaram. A primeira rodada identificou valores em reais interpretados como fórmulas Markdown e rolagem horizontal em três seções. A correção preservou os valores como texto e eliminou o problema na repetição dos testes.

Os cinco arquivos passaram pelo validador do importador, com 30 identificadores e chaves permanentes únicos. Passaram os 49 testes de conteúdo e os três de autenticação administrativa. O pacote consiste em conteúdo e documentação. Build, lint e checagem de tipos do aplicativo ficaram fora do ensaio.

## Aplicação no catálogo

O material está em `topicos/`. A simulação administrativa do catálogo exige a configuração autorizada do ambiente de destino, ausente nesta sessão. As 30 seções aguardam essa importação.

1. Abra o checkout de `main` no ambiente já configurado para administração do acervo.
2. Simule cada arquivo com `npm run content -- import CAMINHO.json --preserve-flashcards`. Compare com a exportação atual. Importar por tópico preserva a ordenação existente. Verifique a ausência de alterações concorrentes e de conflitos de identificação.
3. Aplique os arquivos aprovados repetindo os comandos com `--apply`. Reabra os cinco tópicos autenticados e confira as 30 seções, os mapas e os recursos disponíveis.
