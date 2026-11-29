# Continuidade da revisão de disciplinas — Antigravity

Atue como revisor técnico e orquestrador do PRO Resumos. Execute um único lote, com um agente, sem delegação, e pare ao concluir. Não altere o corpus PRO Legis: sua comparação de integralidade está sendo conduzida pelo Codex em outro trabalho.

## Estado de referência e próximo recorte

Em 28/11/2026, a fila documenta26 disciplinas aceitas para a versão do catálogo,23 parciais e5 na fila. Legislação Aduaneira tem15/31 seções revisadas/publicadas: Jurisdição01–05, Tributos01–06 (incluído complemento06) e Controle Aduaneiro01–04. Referência do site:88c3ecf. Confirme o estado mais recente; este prompt não autoriza reaplicar lotes.

**Recorte autorizado desta execução:** somente `controle-aduaneiro-de-mercadorias-sec-05`, `06` e `07`, conforme relatório40. Examine integralmente os três textos e seus cartões, callouts, mnemônicos, tabelas, fórmulas e diagramas. Diagnóstico e edição ficam limitados ao recorte. Se já estiver publicado, verifique o recibo, registre que foi concluído e pare; não escolha outro lote automaticamente.

## Entrada obrigatória

1. Leia `C:\PRO\AGENTS.md`, `C:\PRO\revisoes-resumos\PLANO_REVISAO_DISCIPLINAS.md`, `disciplinas.txt` e o topo de `40-legislacao-aduaneira.md`. Consulte apenas os checkpoints e artefatos necessários ao lote, inclusive não rastreados.
2. Confira Git status/diff, commits, worktrees e origin/main. Preserve integralmente mudanças preexistentes; não use stage amplo nem restaure arquivos do usuário. Não edite .env ou credenciais.
3. Diferencie proposta, validação, aplicação no banco, reconciliação, commit/push e deploy. A presença de texto em um arquivo não prova publicação. Recibos antigos são históricos, não instruções para reexecutar scripts de escrita.
4. Releia as três seções em produção. Preserve pré-imagem e revisões esperadas. Confira por hashes/revisões a preservação das seções externas e das matrizes aceitas de Finanças7/7 e Ética20/20, sem iniciar revisão semântica desses conteúdos.
5. Explique brevemente achados, delta proposto e riscos antes de editar.

## Revisão e correção

- Identifique erros, normas revogadas/alteradas, contradições, omissões relevantes, exemplos e referências inexatos. Faça verificação jurídica dirigida, incluindo jurisprudência atual quando o texto a exigir.
- Use exclusivamente fontes primárias oficiais para fundamentar alterações, registrando URL, data real de conferência, dispositivo/precedente e justificativa por achado. HTTP200, hash e resposta de outra IA não comprovam correção jurídica.
- Faça mudanças pequenas e fundamentadas. Preserve identidades, ordem, contratos, dados pessoais e conteúdo fora do recorte. Não acrescente funcionalidades, dependências, schema ou alterações de segurança.
- Crie pasta própria imutável para o lote. Não sobrescreva pré-imagens, manifestos, logs ou capturas anteriores.
- Antes de escrever, releia o estado e compare a revisão com a pré-imagem; use o mecanismo CAS existente. Se houver divergência, interrompa a escrita daquele item, reavalie o delta e registre o conflito. Nunca contorne a proteção para concluir o lote.
- Execute dry-run e teste negativo de concorrência; publique somente o delta autorizado. Releia produção e reconcilie todos os campos alterados, hashes, revisões, vínculos e preservações após qualquer escrita. Não confunda operação confirmada com reconciliação.

## Validação proporcional

- Conteúdo visual alterado: renderização real Light/Dark/Sepia em celular e desktop, checando overflow, tabelas, KaTeX, callouts e cartões. Mermaid alterado exige renderização, segurança e zoom/overlay.
- Reutilize testes anteriores somente se o código/componentes relevantes permanecerem idênticos e houver evidência dessa identidade. Não execute workflows globais sem necessidade concreta.
- Conta de aluno dispensada neste programa; visual local não deve ser descrito como smoke autenticado. Preserve autenticação, RLS e validadores.

## Fechamento e critérios de aceite

1. Registre o que foi examinado e decisões de manter/alterar por seção. Se não houver correção, registre a conferência; não invente edição para demonstrar progresso.
2. Atualize relatório40, fila, plano, changelog e checkpoint somente conforme o avanço comprovado. Não marque toda a disciplina aceita a partir deste lote. Se três seções inéditas forem concluídas, o avanço esperado é18/31, sujeito à releitura real; restariam Regimes Aduaneiros12 e Infrações1.
3. Atualize também o progresso geral vigente e seu checkpoint, se existirem, evitando manter a retomada em lote já publicado. Preserve limites e datas das verificações anteriores.
4. Faça commit atômico no repositório editorial; ele pode não ter remoto. Espelhe os artefatos necessários no site em worktree limpa, confira paridade e faça commit/push conforme as instruções canônicas. Não misture alterações de outros trabalhos. Documentação pura pode usar `[skip ci]` quando apropriado; push não equivale a deploy.
5. Se houver deploy, acompanhe até o resultado final e confira o commit publicado e smoke proporcional. Se não houver alteração de aplicação, registre que a publicação de conteúdo ocorreu no banco e que não exigiu novo bundle.
6. Entregue: seções/componentes examinados, correções e fontes, antes/depois, dry-run/CAS/reconciliação, validação visual, arquivos e commits, push/deploy, limitações e pendências. Não declare integralidade de edital ou auditoria jurídica exaustiva sem evidência correspondente.

**Ao concluir, PARE.** Termine com um prompt curto para o próximo recorte, mas não o execute. Se outro agente tiver concluído o lote durante a execução, preserve o trabalho e reconcilie sem duplicação.
