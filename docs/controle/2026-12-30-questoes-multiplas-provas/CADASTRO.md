# Vincular uma questão a vários cadernos

A migration 059 cria cadernos com identidade própria e registra cada ocorrência com o número impresso na prova. Uma questão canônica pode aparecer em vários cadernos com o mesmo ID. As tentativas, os erros e as marcações continuam associados a esse ID.

## Conferência editorial

1. Confira cada ocorrência no caderno e no gabarito oficial definitivo. Registre a origem e uma chave estável por caderno, incluindo versão, cargo ou tipo quando necessário.
2. Confirme enunciado, alternativas, ordem das alternativas, gabarito e validade antes de reutilizar uma questão. Texto idêntico sozinho é insuficiente. Divergências exigem revisão editorial. Se já houver duas questões cadastradas com históricos próprios, preserve os dois registros.
3. Consulte `public.questions` pelo `external_id` exato e confirme o ID canônico, o status e a origem antes de preparar o vínculo. A associação não muda o status editorial: apenas questões publicadas e visíveis para a conta aparecem em Provas anteriores.

## Cadastro controlado

Faça os vínculos em uma migration de dados revisada, depois da migration 059. Use uma transação por revisão. Cadastre primeiro o caderno com `INSERT INTO public.question_exam_notebooks (source_key, institution, position_name, exam_board, exam_year, notebook_label)` e os metadados conferidos. Use um código estável como `banca:ano:edital:cargo:tipo` para `source_key`. Use somente o identificador do caderno em `notebook_label`, pois o site já exibe o prefixo “Caderno”.

Consulte os IDs por chave exata antes de inserir. A instrução abaixo mostra a ordem dos valores em uma consulta parametrizada, que envia os três valores conferidos separadamente do SQL.

```sql
INSERT INTO public.question_exam_occurrences
  (notebook_id, question_id, question_number)
VALUES ($1, $2, $3)
RETURNING id, notebook_id, question_id, question_number;
```

Se a chave do caderno ou o vínculo já existir, confira os dados persistidos. Reaproveite uma linha idêntica e encaminhe qualquer divergência para revisão. As restrições do banco rejeitam número inválido, IDs inexistentes, número já ocupado ou uma segunda ocorrência da mesma questão no mesmo caderno. Confira a contagem e os números esperados na transação antes de confirmar. A conta comum acessa apenas o catálogo publicado e não tem permissão para cadastrar cadernos ou vínculos.

O catálogo legado continua agrupando os itens pelos identificadores históricos. Use vínculos inicialmente para cadernos distintos ou ainda não catalogados. Cadastrar um caderno já representado pelo legado criará outra entrada com índice próprio. Uma eventual consolidação desses índices precisa de uma correspondência editorial explícita.

## Ativação e conferência

1. Aplique a migration 059 pelo fluxo autorizado de mudanças do Supabase. A aplicação anterior à migration continua exibindo o catálogo legado.
2. Revise e aplique a migration de dados com os cadernos e vínculos confirmados.
3. No site, abra **PRO Questões → Provas anteriores**. Busque pelo cargo, órgão, banca, ano ou identificador do caderno. Em cada resultado, abra **Ver índice** e compare os números com o caderno oficial. Uma questão presente em dois cadernos deve levar ao mesmo link de resolução.
4. Confira com duas contas habilitadas. Oculte a questão em uma conta e confirme que ela sai dos seus índices e permanece visível na outra. As tentativas anteriores devem continuar disponíveis na conta que as registrou.
