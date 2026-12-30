# Revisão da degustação

Pedido de aproximar capa e material gratuito da área paga. Comparar com git diff 64b42af..HEAD. Em src/app, páginas inicial, landing, amostra e guias. Componentes landing-page-content, study-sample e flashcard-deck. Dados em src/lib/study-samples.json, testes study-samples e questions-ui, registro no CHANGELOG.md.

## Critério de seleção

Uma seção entre três em Dos princípios fundamentais, uma entre treze no Processo Administrativo Federal e uma entre quatro em Amostragem. As três seções estão ativas no extrato T01-ATUAL-EXTRATO-RESUMOS.json de 28/12/2026. O teste confere identificadores, disciplina, título, número de cartões e SHA-256 do texto completo contra esse extrato.

Arquivos de importação em 4json_importar, comparados localmente em 29/12/2026

- 002_direito-constitucional_reescrito_processado.json · principios-fundamentais-sec-02 · três cartões.
- 009_direito-administrativo_reescrito_processado.json · disposicoes-gerais-art-1-sec-01 · dois cartões.
- 016_Auditoria_reescrito_processado.json · amostragem-sec-03 · dois cartões.

Os enunciados e respostas vieram desses arquivos, com remoção dos delimitadores de negrito nas respostas exibidas como texto simples. O extrato de produção registra a quantidade de cartões, sem o teor. Sem consulta em tempo real ao banco, sem dados de usuário ou mudança de acesso. Versão estática. Para atualizar o conteúdo, conferir o novo extrato antes de substituir as seções. A atividade anterior permanece como leitura complementar.

## Roteiro

Em /resumos/landing, abrir a prática e responder. Em /resumos/amostra escolher cada tema pelo índice, responder, virar o cartão e avançar. Conferir os links para o tópico completo sem sessão. Verificar também o exercício complementar e o acesso pelo índice de guias.

O teste antigo de capa procurava o nome da função removida. Passou a exigir a presença dos componentes reais de leitura e prática. A primeira verificação de interação detectou o estado desativado herdado pelos botões. O cartão mantém o bloqueio do verso antes da resposta e permite ativar os botões com o teclado.

Chrome local nos temas claro, escuro e sépia em 360 e 1366 px. Leitura, resposta por mouse e teclado, gabarito e avanço em 60 cartões contando repetições na capa. Acesso anônimo aos três tópicos completos redirecionado para login. Conferidos exercício complementar e destino do primeiro link de assinatura. Sem sessão de assinante real. 298 testes passaram, 5 integrações sem acesso ao Supabase ou material de prova ficaram de fora. Conteúdo 50/50, autenticação 3/3, lint sem erros e 13 avisos preexistentes, TypeScript e build aprovados. Auditoria sem vulnerabilidades.
