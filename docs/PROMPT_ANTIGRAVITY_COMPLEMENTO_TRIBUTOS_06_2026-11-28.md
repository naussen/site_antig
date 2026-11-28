# Complemento dirigido — seção 06 — Legislação Aduaneira

Atue como revisor e orquestrador. Execute **somente o complemento da seção `tributos-incidentes-no-comercio-exterior-sec-06`**, conforme `docs/PARECER_ANTIGRAVITY_TRIBUTOS_05_06_2026-11-28.md`. Não inicie o próximo tópico nem reaplique o lote 05–06 já publicado.

## Diagnóstico obrigatório

- Leia `C:\PRO\AGENTS.md`, confira Git/status/diff e preserve mudanças preexistentes. Use checkout isolado atualizado se necessário.
- Leia o parecer independente, os respectivos `achados.json` e evidências em `docs/auditoria-tributos-05-06-20261128/`, o relatório 40 canônico em `C:\PRO\revisoes-resumos\40-legislacao-aduaneira.md` e o checkpoint publicado `tributos-05-06-20261128-v1`.
- A referência publicada da seção 06 é `f0ee64dd-fec2-4a26-b603-cb9458270e11`, unidade `b660b232-9fcf-4db7-8b95-45f27144a6aa`. Confira o estado atual no banco; não substitua automaticamente a revisão esperada se houver edição concorrente.
- Preserve a seção 05 (`234be1f0-9b22-4c1b-911b-d56587fdcba3` na fotografia), as outras 29 seções da disciplina, seus vínculos e os aceites de Finanças Públicas e Ética. Revalide as identidades e hashes atuais.

## Correções delimitadas

1. **ADU-06-CF-NOVENTENA:** no texto e no segundo callout, preserve a noventena da CIDE-Combustíveis, mas retire o art. 195, § 6º, como seu fundamento. Fundamente em CF, arts. 149 e 150, III, “c”, mantendo a exceção à anterioridade anual do art. 177, § 4º, I, “b”. O art. 195, § 6º, diz respeito às contribuições sociais de seguridade. Confira novamente a Constituição oficial antes da edição.
2. **ADU-06-GAS-VIGENCIA:** atualize o trecho que atribui vigência de cinco anos à Lei nº 14.237/2021. O texto oficial conferido em 28/11/2026 traz o art. 8º na redação da MP nº 1.400/2026, com vigência até **19/11/2031**. Confira a situação atual da MP e eventual lei de conversão antes da aplicação. Não conclua que o auxílio ou sua destinação de recursos terminou em 2026.

Fontes primárias de partida:

- Constituição: https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm
- Lei nº 14.237/2021: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14237.htm
- MP nº 1.400/2026: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1400.htm

HTTP 200 não comprova vigência ou pertinência. Confira a redação, a cadeia de alterações e a data de produção de efeitos. Registre URL, dispositivo e data efetiva da conferência.

## Execução e validação

- Trabalhe com um agente, sem delegação, em pasta nova `tributos-06-complemento-<data>-<versao>`. Não sobrescreva recibos v1 nem execute novamente seu modo `apply` ou seu fechamento.
- Explique o delta e riscos antes de editar. Faça alterações pequenas, preservando IDs, títulos, ordem, mnemônicos, fórmulas, contratos e dados pessoais. PRO Legis permanece fora do escopo.
- Preserve pré-imagem atual, faça dry-run e publique pelo mecanismo existente de CAS por identidade/revisão esperada. Não use `force`, upsert desprotegido ou ajuste da revisão esperada para vencer conflito.
- Valide o conteúdo completo da seção afetada e os componentes alterados, inclusive texto e callout nos temas Light/Dark/Sepia em celular e desktop. Reutilize verificações já válidas quando não houver mudança que justifique repeti-las. Não faça workflows globais desnecessários.
- Após a escrita, releia independentemente e reconcilie a nova revisão, texto e componentes; confira preservação das outras 30 seções e das disciplinas aceitas. Não declare rollback ou publicação sem evidência.
- Não altere `.env`, credenciais, schema, segurança, dependências, notas ou progresso. Não introduza fluxo editorial no PRO Legis. A conferência com conta de aluno continua dispensada para este programa de Resumos; teste local não é smoke autenticado.

## Entrega e parada

Atualize o relatório 40 e o novo checkpoint com o complemento, fontes, achados resolvidos, antes/depois, preservações e limitações. Preserve o histórico v1. O complemento não acrescenta novas seções ao avanço de 11/31. Ajuste o estado somente ao que foi comprovado.

Faça commits atômicos, espelhe os artefatos necessários no site, faça push conforme o cânone e acompanhe eventual deploy até o resultado. Informe verificações executadas/reutilizadas, revisão nova, arquivos, commits e pendências.

**PARE ao concluir essa única seção.** Depois, entregue apenas um prompt para o próximo recorte de Controle Aduaneiro de Mercadorias, limitando a execução inteira, inclusive diagnóstico, a até cinco seções. Não execute o próximo recorte.
