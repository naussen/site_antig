# Controle de Progresso — Expansão de +1.000 Questões Publicadas (Sem Comentários)

- **Data de início:** 2026-12-29
- **Orquestrador:** Antigravity (`Z:\PRO`, `Z:\PRO\site-main`, `Z:\PRO\questoes`)
- **Modelo dos Subagentes:** `Gemini Hydrogen (Medium)` (execução estritamente sequencial, 1 subagente por vez, revisão crítica a cada entrega)

## Objetivo e Critérios de Aceite
Adicionar, auditar e publicar **mais de 1.000 questões novas** no site (`status = 'published'`, `explanation_markdown = null`, mantendo `public.question_explanations` intacta para preenchimento futuro), provenientes exclusivamente de fontes públicas oficiais sem login (`cebraspe.org.br`, `conhecimento.fgv.br/concursos`, `fcc.org.br`, `vunesp.com.br`), respeitando:
1. **Etapa 0 (BD/Ambiente):**
   - Recriar/corrigir `Z:\PRO\questoes\.venv` (atualmente apontando para `C:\PRO\questoes\.venv`) com `requirements.txt`.
   - Em `Z:\PRO\site-main`, criar e aplicar (com backup verificável das funções/metadados, dry-run em transação revertida e SQL de rollback condicional) a Migration `057_allow_published_questions_without_explanation.sql`:
     - Ajustar `private.validate_published_question` para permitir publicar questões sem linha publicada em `public.question_explanations`, preservando a tabela `public.question_explanations`, 1 disciplina primária ativa obrigatória, contagem válida de opções, `question_answer_keys` obrigatório (zero anuladas) e coerência tópico-disciplina.
     - Ajustar `public.get_question_answer` de `INNER JOIN` para `LEFT JOIN public.question_explanations ... AND explanation.status = 'published'` para que o botão "Ver resposta" no site funcione em questões publicadas sem comentário (`explanation_markdown: null`, compatível com `submit_question_answer` e `question-card.tsx`), atualizando `src/types/database.ts` (`explanation_markdown: string | null`) e testes em `Z:\PRO\site-main`.
2. **Prioridade máxima de relevância:**
   - Áreas: Fiscal, Controle, Judiciária e Policial (grandes concursos nacionais/estaduais primeiro).
   - Bancas: Cebraspe e FGV primeiro; FCC e Vunesp com piloto validado antes de eventual escala.
   - Coleta respeitosa: `>= 1,05s` entre requisições (1 req/s), `User-Agent` identificado, zero contorno de login/CAPTCHA/401/403.
3. **Anti-duplicidade rígida em 3 níveis antes de baixar/importar:**
   - (a) URL normalizada da prova/concurso;
   - (b) SHA-256 do PDF contra manifestos locais (`manifesto_downloads.jsonl`) e `source_metadata->>'sha256_pdf'` no Supabase;
   - (c) `external_id` e `source_content_hash` contra **todo** o banco Supabase (`published` + `draft` + `archived`, total atual = 73.163 questões).
4. **Qualidade na raiz:**
   - Exclusão de anuladas na raiz: registradas em `Z:\PRO\questoes\data\excluidas\` para fechar 100% da reconciliação matemática com o gabarito oficial definitivo, **nunca** enviadas ao Supabase.
   - Parser sem vazamento de discursivas, cabeçalhos ou rodapés.
   - Classificação de disciplina sem vazamento de "Conhecimentos Específicos"/"Conhecimentos Básicos" e sem chute (baixa confiança -> `revisar`/`null`, retida localmente, não publicada).
5. **Fluxo de banco e verificação:**
   - Normalização em `pro-questions/v1` -> importação em `status = 'draft'` -> auditoria campo a campo (paginação PostgREST sempre com `order=id.asc`) -> publicação controlada sem comentários (backup + CAS por `updated_at` + rollback condicional) -> verificação autenticada nas RPCs do site (`list_questions`, `list_questions_filtered`, `list_questions_filtered_v2`, `list_question_filters`, `list_question_disciplines`, `get_question_answer`), confirmando visibilidade, metadados corretos, `explanation_markdown = null` e invisibilidade de `draft`/`archived`.

## Baseline Inicial do Banco (2026-12-29)
- `questions.published`: `1.025`
- `questions.draft`: `70.053`
- `questions.archived`: `2.085`
- **Total em `public.questions`:** `73.163` (mesmo universo histórico de `71.078` + `2.085`, após `1.025` já promovidas de `draft` para `published` nas ondas anteriores)
- `question_explanations.published`: `3.110` | `draft`: `27.050` | `rejected`: `184`
- **Meta de conclusão:** `questions.published >= 2.026` (> 1.000 novas questões adicionadas ao banco nesta operação e publicadas/verificadas nas RPCs).

## Checklist de Execução
- [x] **Marco 0 — Ambiente Python e Migration 057:** (APROVADO na revisão crítica do Orquestrador)
  - [x] Recriar/corrigir `Z:\PRO\questoes\.venv` apontando para `Z:\PRO\questoes\.venv`, instalar `requirements.txt` e validar imports + testes offline (`74 OK, 1 skipped` na suíte completa; `13/13 OK` em `tests/test_parser_questoes.py`).
  - [x] Criar `Z:\PRO\site-main\supabase\migrations\057_allow_published_questions_without_explanation.sql`, `Z:\PRO\site-main\supabase\scripts\rollback_057_allow_published_questions_without_explanation.sql`, atualizar `src/types/database.ts` e `tests/questions-migration-security.test.mjs`.
  - [x] Gerar backup pré-migration (`Z:\PRO\questoes\relatorios\etapa0_migration057_backup_pre_apply.json`), executar dry-run transacional (`1.025` publicadas validadas + caso positivo sem explicação + 2 contraexemplos negativos bloqueados + `ROLLBACK`), aplicar Migration 057 no banco remoto, registrar `057` em `schema_migrations` (`Z:\PRO\questoes\relatorios\etapa0_migration057_recibo.json`) e validar testes automatizados do site (`test:questions` 33/33, `test:questions-import` 5/5, `test:backup` 9/9, `tsc --noEmit` 0 erros, `lint` 0 erros).
- [x] **Marco 1 — Índice Anti-Duplicidade (3 Níveis) e Seleção/Coleta de Provas Novas Prioritárias:** (APROVADO após ajuste solicitado pelo Orquestrador)
  - [x] Exportar snapshot completo de anti-duplicidade do Supabase (`73.163` questões lidas com `order=id.asc` + cursor `id=gt.last_id`, `count=exact`, `0` perda) + manifestos locais (`Z:\PRO\questoes\src\antiduplicidade.py`, `Z:\PRO\questoes\data\indice_antiduplicidade_v3\snapshot_banco_e_local.json`, `Z:\PRO\questoes\relatorios\etapa1_antiduplicidade_diagnostico.json`).
  - [x] Inspecionar as 4 bancas a `1 req/s` (`Cebraspe`: HTTP 200; `FGV`: HTTP 200; `FCC`: HTTP 200; `Vunesp`: HTTP 403 `Access Denied`, parada imediata respeitada) e mapear `282` provas objetivas inéditas com gabarito definitivo + filtro anti-subjetiva + curadoria das `49` melhores provas (`3.420` questões brutas estimadas, `28` Cebraspe + `21` FGV, equilibradas nas 4 áreas: `12` fiscal, `14` policial, `9` controle, `14` judiciária) em `Z:\PRO\questoes\data\expansao_1000_v3\provas_lote_download_etapa2.csv` (`84` testes unitários aprovados).
- [x] **Marco 2 — Download Oficial Público (1 req/s) com Checagem SHA-256:** (APROVADO na revisão crítica do Orquestrador)
  - [x] Baixar PDFs de provas e gabaritos oficiais definitivos (`93` reqs a `>= 1,05s`/req, `User-Agent` identificado), validando assinatura `%PDF-`, leitura PyMuPDF (`681` págs prova + `281` págs gabarito) e SHA-256 contra o índice anti-duplicidade (`0` colisões aceitas). Resultado: `47` provas aprovadas (`28` Cebraspe + `19` FGV; `10` fiscal, `9` controle, `14` judiciária, `14` policial; `3.280` questões brutas estimadas) em `Z:\PRO\questoes\data\expansao_1000_v3\provas_baixadas_ok.csv` (`85` testes unitários aprovados).
- [x] **Marco 3 — Extração de Texto, Parsing Rigoroso e Isolamento de Anuladas na Raiz:** (APROVADO após ajuste geométrico anti-banner decorativo)
  - [x] Extrair texto e parsear questões + gabaritos definitivos sem vazamento de discursivas/rodapés e com filtro geométrico cirúrgico para eliminar banners decorativos `Questão N` do Cebraspe ME (`0` falsos `[IMAGEM]` na alternativa `E`; `0` vazamentos residuais em `scan_text_v3`).
  - [x] Separar 100% das questões anuladas em `Z:\PRO\questoes\data\excluidas\anuladas_expansao_v3.jsonl` (`125` anuladas excluídas na raiz) com reconciliação matemática fechada nas `34` provas aprovadas sem ressalva (`2.382 == 2.257 válidas + 125 anuladas + 0 retidas`; `13` provas divergentes/ambíguas em quarentena documentada; `90` testes unitários, `89 OK, 1 skipped`).
- [x] **Marco 4 — Classificação Taxonômica de Alta Confiança e Normalização `pro-questions/v1`:** (APROVADO + Trava Hard Kill-Switch Anti-Custo Vertex AI instalada em `paid_api_guard.py`, `paid_api_guard.cjs` e `qpygem`)
  - [x] Classificar disciplinas nas 84 disciplinas ativas do banco sem vazamento de "Conhecimentos Específicos" e sem chute (`2.257` válidas -> `19` deduplicadas intra-concurso -> `1.704` classificadas com alta confiança em `48` disciplinas ativas + `534` retidas em `revisar`/`null`).
  - [x] Empacotar `1.704` questões válidas, inéditas e classificadas com alta confiança em `48` lotes `pro-questions/v1` (`0` anuladas, `0` colisões nos Níveis A, B e C; `98` testes unitários em `Z:\PRO\questoes`, `97 OK, 1 skipped`; `24/24 OK` em `Z:\PRO\qpygem`).
- [x] **Marco 5 — Importação em `draft`, Auditoria Campo a Campo e Publicação Controlada (> 1.000 novas):**
  - [x] Importar 48 lotes novos (`1.704` questões, `6.840` opções, `1.704` gabaritos, `1.704` vínculos de disciplina ativa) em `status = 'draft'` no Supabase com dry-run prévio e rollback SQL (`Z:\PRO\questoes\relatorios\etapa5_import_draft_v3_recibo.json`).
  - [x] Auditar campo a campo no banco via PostgREST com `order=id.asc` (`1.704/1.704` 100% conformes, `0` divergências, `0` linhas criadas/alteradas em `question_explanations`; `Z:\PRO\questoes\relatorios\etapa5_auditoria_campo_a_campo_v3.json`).
  - [x] Publicar controladamente (dry-run -> backup -> CAS por `updated_at` -> rollback condicional) as `1.704` novas questões (`questions.published`: `1.025` -> `2.729`, superando com ampla margem `> 1.000` novas questões; `Z:\PRO\questoes\relatorios\etapa5_publicacao_v3_recibo.json`).
- [x] **Marco 6 — Verificação Final nas RPCs do Site, Build/Testes e Commits:**
  - [x] Verificar todas as RPCs autenticadas do site (`list_questions`, `list_questions_filtered`, `list_questions_filtered_v2`, `list_question_filters`, `list_question_disciplines`, `get_question_answer`), confirmando `14/14` asserções aprovadas (`total_count = 2.729`, `58` disciplinas visíveis, metadados corretos, `explanation_markdown = null`, e invisibilidade de `draft`/`archived` + RLS; `Z:\PRO\questoes\relatorios\etapa6_verificacao_rpcs_v3_recibo.json`).
  - [x] Rodar suíte completa de verificação em `Z:\PRO\questoes`, `Z:\PRO\qpygem` e `Z:\PRO\site-main`, atualizar `CONTROLE.md` / `CHANGELOG.md` e realizar commit atômico em `Z:\PRO\site-main`.

## Decisões Registradas
1. **Descoberta de baseline:** O banco tem atualmente `73.163` questões (`1.025` `published` + `70.053` `draft` + `2.085` `archived`), que correspondem exatamente às `71.078` + `2.085` históricas mencionadas no pedido (sendo `1.025` já promovidas de `draft` para `published` em ondas anteriores). Para adicionar **> 1.000 questões novas** sem reimportar provas já presentes no banco (incluindo `draft` e `archived`), faremos ingestão de provas novas inéditas passando pelos 3 níveis de anti-duplicidade contra todas as `73.163` linhas existentes.
2. **Compatibilidade de `get_question_answer` com `explanation_markdown = null`:** A RPC `public.get_question_answer` (criada na Migration 041) usava `INNER JOIN public.question_explanations`, o que retornaria erro `question not found` ao clicar em "Ver resposta" numa questão publicada sem comentário. Na Migration 057, além de ajustar `private.validate_published_question`, trocaremos esse `JOIN` por `LEFT JOIN` em `public.get_question_answer` para devolver `explanation_markdown: null` (mesmo comportamento já adotado em `public.submit_question_answer` e já tratado visualmente em `question-card.tsx` linha 246).
