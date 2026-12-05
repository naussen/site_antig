# Auditoria de Matemática — 05/12/2026

## Escopo e inventário

| Tópico | Seções ativas | Avaliação |
|---|---:|---|
| Matemática (`matematica`) | 2 | Matemática, `matematica-sec-01`, e Matemática Básica, `matematica-sec-02`, lidas integralmente. |
| Aritmética e Álgebra (`aritmetica-e-algebra`) | 0 | Parte do assunto consta em Matemática Básica. Frações e operações, divisibilidade, MDC e MMC, potências, raízes e desigualdades permanecem lacunas para avaliar em material próprio. |
| Geometria Plana e Espacial (`geometria-plana-e-espacial`) | 0 | Parte do assunto consta em Matemática Básica. Áreas e perímetros de figuras planas são lacunas para avaliar em material próprio. |
| Porcentagem e Proporcionalidade (`porcentagem-e-proporcionalidade`) | 0 | Matemática Básica traz regra de três. Base percentual e descontos e aumentos sucessivos são lacunas. Há uma proposta local anterior de uma seção em `preparacao-v3/import/porcentagem-e-proporcionalidade.json`, fora do lote publicado. |

Inventário confirmado no navegador autenticado. A pré-imagem local de 03/12/2026 às 22h23 (São Paulo), em `iteracao-08-exatas/publicacao/preimagem.json`, registra as revisões `aa06fcb3-bd29-470b-a346-e8829e2b820f` e `aa6f0466-f2d8-495a-a8ed-f0d27b13ed87`. O recibo de `iteracao-04-exatas/publicacao-matematicas-v2` comprova a publicação anterior de Matemática Básica em 03/12. O PDF local `ok Raciocínio Lógico, Matemática, Estatística e Matemática Financeira.pdf` traz material correspondente, incluindo fração geratriz e geometria, sem constituir três resumos separados no catálogo.

## Alterações de conteúdo

| Tópico | Antes | Depois | Fonte ou conferência em 05/12/2026 |
|---|---|---|---|
| Matemática | Seção introdutória com aviso, mnemônico PFR e mapa | Revisada e mantida. | Conferência interna e navegação no leitor. |
| Matemática Básica | O exemplo de duas equações contraditórias tinha determinantes substituídos iguais a −1 e 1, apesar de ilustrar o caso em que todos zeram. | Sistema de três equações com colunas repetidas, todos os determinantes nulos e contradição 0 = 1 no escalonamento. | [OpenStax, regra de Cramer e propriedades do determinante](https://openstax.org/books/precalculus-2e/pages/9-8-solving-systems-with-cramers-rule). Cálculo independente. |
| Matemática Básica | Crescimento ou diminuição de grandezas usados para justificar a proporcionalidade. | Razão ou produto constantes. Receita, velocidades por percurso, produtividade e jornada explicitadas. | [OpenStax, variação direta e inversa](https://openstax.org/books/elementary-algebra-2e/pages/8-9-use-direct-and-inverse-variation). |
| Matemática Básica | Tangente sem argumento ou condição de definição. Caso de congruência por dois ângulos e um lado sem especificar a posição do lado. | Restrição do cosseno, correspondência em Tales e distinção entre ALA e LAA. Hipóteses de polígonos simples e terminologia de circunferência. | [OpenStax, funções trigonométricas](https://openstax.org/books/precalculus-2e/pages/5-3-the-other-trigonometric-functions), [triângulos](https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles) e conferência geométrica. |
| Matemática Básica | Arranjos e combinações sem hipóteses explícitas. Permutação circular sem definir equivalência. | Elementos distintos, escolha sem repetição, limites para o número de escolhas e equivalência por rotação. | [OpenStax, princípios de contagem](https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles). |
| Matemática Básica | Expressões extensas na largura de celular e blocos matemáticos agrupados em sequência. Fórmulas de bloco e ponto e vírgula usados dentro de células. | Fração geratriz e PA em linhas curtas, vetores definidos separadamente, matrizes compactas, blocos KaTeX isolados, fórmulas inline em células e subtítulos hierárquicos. | Contrato da skill Exatas e renderização no navegador. |

O arquivo `matematica.json` mantém a seção 01 e altera apenas o texto da seção 02. O pacote inclui as duas seções na ordem original porque a ferramenta de importação usa a posição de cada item para definir sua ordem. Identidades, títulos, mapas e recursos foram preservados. O cálculo independente confirmou a fração 4.282.607/99.000, a média 8,675, os resultados de proporcionalidade 24/7 horas e 10 dias, as contagens 56, 336 e 1.260 e a inversa da matriz.

## Verificação no site e no material revisado

- Em [Matemática no PRO Resumos](https://proconcursos.com.br/resumos/matematica), as duas seções abriram com a sessão existente. Foram conferidos os temas Claro, Escuro e Sépia em 375 px e em desktop. Os dois mapas renderizaram. O mapa ampliado abriu nas duas seções, o zoom mudou de 135% a 150% na seção 02 e foi possível fechar a sobreposição.
- A seção 02 em produção tinha uma área de texto de 291 px no celular. O conteúdo ultrapassava o artigo em 18 px, embora a página não ganhasse rolagem horizontal. Foram observadas 198 expressões KaTeX e nenhum erro de renderização.
- A navegação entre módulos no site abriu os três cadastros vazios, todos com 0/0 seções. O editor de notas abriu na seção correta. O preenchimento temporário habilitou Salvar e, ao limpar, o botão voltou a ficar desabilitado. Os controles e o indicador de progresso estavam disponíveis. Gravação de notas e conclusão persistida ficaram fora do teste com a conta do usuário. As duas seções não contêm flashcards.
- O conteúdo revisado passou em 12 verificações locais no Chrome, cobrindo as duas seções, os três temas e 375/1200 px. A área de texto no celular foi ajustada aos 291 px medidos em produção. O navegador renderizou 47 fórmulas em bloco e sete tabelas em Matemática Básica, sem erros KaTeX nem conteúdo escapando da largura do artigo. A última coluna de cada tabela pôde ser alcançada. Com um diagrama inválido isolado, o visualizador mostrou o aviso, permitiu consultar a fonte e preservou o parágrafo adjacente.
- O arquivo revisado foi validado localmente pelo contrato de importação no modo que preserva flashcards. Passaram 49 testes de conteúdo e 3 de autenticação administrativa. A checagem de tipos passou. O lint terminou com 13 avisos existentes, sem erros. Duas tentativas suplementares de build com webpack falharam com EPERM ao criar subpastas de `.next`. O lote altera conteúdo e documentação.

## Publicação

O arquivo é um pacote de importação do tópico Matemática. A publicação em `main` versiona o material. O site de produção lê o conteúdo importado no Supabase.

A tentativa de simulação pelo comando documentado de importação parou por falta de configuração administrativa no processo. A publicação no site e a conferência autenticada do texto novo ficam pendentes. Na sessão administrativa autorizada, conferir os IDs das revisões ativas das duas seções. Se corresponderem aos registrados acima, rodar `npm run content -- import docs/revisoes-resumos/48-matematica-20261205/matematica.json --preserve-flashcards`, revisar a simulação, repetir com `--apply` sem usar `--replace` e testar novamente o leitor autenticado.

## Subdivisão do material revisado

O pacote agora tem nove seções: Matemática (introdução), Matemática Básica (aritmética, médias e progressão aritmética), Progressão Geométrica, Logaritmos e Funções, Regra de Três Simples e Composta, Equações de Primeiro e Segundo Grau, Matrizes e Determinantes, Sistemas Lineares, Geometria e Trigonometria e Combinações, Arranjos e Permutações.

As duas seções existentes conservam seus identificadores e mapas. Os sete novos IDs são permanentes. A conferência textual confirmou a preservação dos parágrafos, das fórmulas e das tabelas do material revisado, com alterações em títulos e limites de seção. Notas e progresso das seções antigas permanecem vinculados aos IDs existentes. Realces de trechos movidos podem precisar ser refeitos, pois seu texto passou para outra seção. Conferir esses vínculos no ambiente autorizado antes da publicação no site. A importação continua sujeita ao procedimento e à conferência de revisões acima.
As nove seções passaram em 54 verificações locais no Chrome, nos três temas e em 375 e 1200 px. Passaram também os 49 testes de conteúdo e a simulação local do contrato com preservação de flashcards.
