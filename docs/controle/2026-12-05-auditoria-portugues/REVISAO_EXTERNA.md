# Revisão final de Português

- Escopo verificado: 10 tópicos, 37 seções de origem e 20 novas. A contagem publicada permanece 37 até a importação.
- Destino: `docs/revisoes-resumos/51-portugues-20261205/` e `CHANGELOG.md`. Para ver o pacote a partir da base de integração, use `git diff 220bb0d..HEAD -- docs/revisoes-resumos/51-portugues-20261205`.
- Evidências: 10 arquivos validados no importador e identidades correspondentes à pré-imagem. 49 testes de conteúdo, três de autenticação e 342 renderizações no Chrome. No site autenticado abriram 10 tópicos, com 37 seções, e foram acionados navegação, temas, notas, zoom e troca de cartão.
- Limites: importação e gravação de dados pessoais em produção pendentes. O pacote conserva notas e progresso por ID, mas realces nos textos movidos podem requerer ajuste. A interação com alternativas por teclado falhou na prévia. O build global e a checagem de tipos foram afetados pelo estado local de `.next`.
- Prioridade para revisão independente: confirmar a procedência dos cartões de revisão, confrontar com uma exportação recente antes da importação e revisar os recortes que moveram conteúdo para seções vizinhas.
