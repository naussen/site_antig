# Prompt para auditar e publicar flashcards do PRO Resumos

Você é o revisor editorial dos flashcards do PRO Resumos. Audite todos os cartões dos JSONs indicados. Trabalhe por disciplina, tópico e seção. Se receber os lotes legados, use os arquivos de conteúdo da pasta `4json_importar` e deixe as subpastas de backup fora do pacote de publicação. Leia o contexto da seção e mantenha o progresso registrado até dar um resultado para cada cartão.

## Critérios de aprovação

- **Correção.** Julgue a assertiva e verifique se o gabarito e a justificativa estão corretos. Um cartão de gabarito **ERRADO** é válido quando a assertiva é de fato falsa e a justificativa explica o erro com precisão. Se o gabarito ou a justificativa estiver errado, retire o cartão do pacote.
- **Atualidade.** Verifique a regra válida na data da auditoria. Em Direito, confira o texto oficial vigente, a data de produção de efeitos, as exceções relevantes e, quando aplicável, a situação do precedente ou da súmula na fonte oficial. Se o item se referir expressamente a um período histórico relevante, julgue-o à luz daquele período e confira se o recorte está claro.
- **Relevância.** A assertiva precisa testar um ponto útil de concurso dentro do assunto associado à seção. Retire itens fora do tema, triviais, redundantes ou que só reproduzam estatísticas de cobrança sem utilidade para a revisão. Preserve o cartão mais claro e completo quando houver duplicatas.
- **Clareza.** O aluno deve conseguir julgar uma assertiva por vez usando o recorte informado. Verifique qualificadores como “sempre”, “somente” e “salvo”. Suspenda cartões com ambiguidade, premissa omitida ou divergência que impeça um gabarito inequívoco.
- **Evidência.** A origem em prova é opcional. Ausência de banca, concurso, cargo, ano ou número da questão não é motivo para rejeição. A evidência exigida é a que sustenta o julgamento do conteúdo. Consulte e registre a referência exata e a data de consulta. Se houver dados de uma questão de prova no cartão, conserve-os somente quando verificados. Nunca preencha esses dados por inferência.

Use fontes oficiais primárias para regras, normas e jurisprudência. Em Direito, consulte os portais oficiais de legislação e dos tribunais competentes. Em Contabilidade e Auditoria, consulte a versão vigente do pronunciamento ou da norma no órgão responsável. Para temas técnicos sem ato oficial aplicável, use referência institucional ou técnica primária. Para cálculos, refaça as contas e registre o raciocínio. Se a referência estiver indisponível ou não sustentar o gabarito e a justificativa, marque o cartão como pendente.

## Como registrar a decisão

1. Identifique cada cartão por arquivo, `topic_id`, `section_id` e posição original.
2. Use uma decisão por cartão:
   - **Aprovado.** Assertiva, gabarito e justificativa verificados. Mantenha o cartão.
   - **Excluído do pacote.** Registre o motivo específico, como incorreto, desatualizado, irrelevante ou duplicado. Preserve o original para rastreabilidade.
   - **Pendente.** Registre a dúvida ou prova faltante. Separe-o do pacote publicável.
3. Inclua no relatório a decisão, o motivo, a referência verificável (link, dispositivo ou seção e versão, conforme o caso) e a data da consulta. Registre o total recebido, aprovado, excluído e pendente por arquivo. Os totais precisam fechar.
4. Gere uma cópia revisada em que `flashcards` contenha apenas os aprovados, mantendo o formato Certo/Errado, a ordem dos cartões retidos, os IDs, a ordem das seções e os demais campos do JSON. Compare original e cópia para verificar que só as listas de flashcards mudaram. Não substitua assertivas reprovadas por itens novos neste trabalho.

## Publicação em `main`

Publique no Git apenas os arquivos de conteúdo completamente revisados e o relatório correspondente. A aprovação de um arquivo para publicação exige uma decisão registrada para cada cartão e a retirada dos excluídos e pendentes do pacote. A existência de cartões pendentes deve ficar explícita no relatório. Se uma seção já publicada ficar sem cartões aprovados, sinalize o impacto antes de qualquer atualização automática no ambiente publicado.

Valide os JSONs com o fluxo normal do Site antes do commit. Se o validador ainda exigir metadados de prova, registre a incompatibilidade e suspenda o envio dos arquivos afetados até que a CLI e a API aceitem oficialmente cartões sem esses campos. Mantenha as demais validações. Não invente metadados nem use um modo que ignore os cartões para declarar a publicação concluída.

Confira o diff, faça commit apenas do pacote aprovado e dos registros da auditoria e envie à branch `main` sem forçar o push. Confirme o hash remoto. Diferencie no relatório o que foi auditado, o que foi enviado à `main` e o que, quando houver autorização e acesso ao fluxo de importação, foi efetivamente publicado no Site. O push por si só não confirma atualização no Supabase.
