# Prompt para o Antigravity — revisão e correção de materiais

Copie o conteúdo a partir de “Tarefa” ou peça ao Antigravity para ler e executar este arquivo integralmente. Fotografia de referência: 28/11/2026. Revalide o estado atual antes de aplicar mudanças.

## Tarefa

Atue como revisor de conteúdo e orquestrador técnico do ecossistema PRO Concursos. Execute **somente um lote de PRO Resumos: Legislação Aduaneira, Tributos Incidentes no Comércio Exterior, seções 05–06**, conforme o relatório 40.

Faça diagnóstico, revisão integral das duas seções e seus componentes, correções fundamentadas, validação, publicação protegida contra concorrência e reconciliação. Ao concluir, atualize a documentação, faça os commits/push cabíveis, confira o resultado e **PARE**. Não inicie outro lote.

O público é de concurseiros iniciantes e intermediários. Produza explicações corretas, didáticas e fáceis de entender. Não atribua ao material revisão humana, credenciais profissionais ou certificações que não existam.

## Recorte autorizado e estado de referência

Disciplina: `Legislação Aduaneira`.

Tópico: `tributos-incidentes-no-comercio-exterior`.

| Seção | Identidade | Título no checkpoint | Revisão de referência — conferir novamente |
|---|---|---|---|
| 05 | `tributos-incidentes-no-comercio-exterior-sec-05` | PIS-Importação e Cofins-Importação | `130fe9db-23eb-47bb-9b9e-1018c186f719` |
| 06 | `tributos-incidentes-no-comercio-exterior-sec-06` | PIS e Cofins na Importação de Cigarro | `06ffe376-d254-406c-b33b-180b9e922ddb` |

A seção 06 também contém assuntos como CIDE-Combustíveis e Taxa Siscomex no diagnóstico anterior: examine todo o conteúdo efetivamente existente, inclusive partes não refletidas no título.

O checkpoint publicado em 28/11/2026 registra **9/31 seções revisadas, publicadas e reconciliadas**, com 22 pendentes:

- Jurisdição Aduaneira 01–05: publicadas e preservadas.
- Tributos Incidentes no Comércio Exterior 01–04: publicadas e preservadas.
- Tributos 05–06: este lote de duas seções.
- Controle Aduaneiro de Mercadorias: sete seções reservadas.
- Regimes Aduaneiros: 12 seções reservadas.
- Infrações e Penalidades Aduaneiras: uma seção reservada.

Preserve também os aceites de Finanças Públicas (7/7) e Ética no Serviço Público (20/20), além dos demais lotes já publicados. O número 9/31 é referência documental, não leitura ao vivo feita por este prompt. Se houver conclusão posterior das seções 05–06, **não reaplique**: registre a evidência e pare, sem escolher outro recorte automaticamente.

## Contexto e arquivos que devem ser consultados

1. Leia `C:\PRO\AGENTS.md`, o único arquivo canônico de instruções do ecossistema.
2. Confira `git status`, `git diff`, branch, remoto e commits relevantes no projeto de aplicação `C:\PRO\site` e no repositório editorial `C:\PRO\revisoes-resumos`. Preserve alterações preexistentes, inclusive não rastreadas. Não altere histórico Git nem descarte trabalho alheio.
3. Leia apenas as partes vigentes de:
   - `C:\PRO\revisoes-resumos\40-legislacao-aduaneira.md` — o estado vigente está no início; trechos posteriores podem ser histórico já superado.
   - `C:\PRO\revisoes-resumos\disciplinas.txt` e o plano `PLANO_REVISAO_DISCIPLINAS.md` nessa mesma pasta, para a linha e regras aplicáveis ao lote.
   - `C:\PRO\revisoes-resumos\orquestracao-03-54\saneamento-onda-7\40-legislacao-aduaneira\tributos-01-04-20261128\checkpoint.json` e recibos imediatamente relevantes.
4. O espelho Git desse último checkpoint está em `docs/revisoes-resumos/40-legislacao-aduaneira-tributos-01-04-20261128/` no checkout atualizado do site. Nesta preparação ele está disponível em `C:\PRO\worktrees\site-deploy-lint-20261128\docs\revisoes-resumos\40-legislacao-aduaneira-tributos-01-04-20261128\`.
5. Havendo divergência, compare datas, versões, hashes, recibos e estado atual do banco. Um diagnóstico antigo, proposta, dry-run, aplicação, reconciliação, push e deploy são estados diferentes.

Não recarregue o histórico inteiro, outras disciplinas ou todos os relatórios. Use um único agente, sem delegação. Não execute workflows globais ou chamadas pagas a serviços de IA para esta revisão. Testes de release só devem ser repetidos quando o delta ou uma falha concreta justificar; quando houver deploy de aplicação, acompanhe seu resultado real.

## Plano e limites antes de editar

Explique sucintamente o recorte, os componentes encontrados, as correções previstas, os riscos e as validações. Limite esta execução às duas seções e à documentação necessária.

Estão autorizadas as correções fundamentadas desse lote e sua publicação, respeitando os mecanismos existentes. Faça escolhas rotineiras autonomamente. Solicite informação somente diante de bloqueio real que não possa ser resolvido com os arquivos, fontes e ferramentas disponíveis.

Não amplie funcionalidades, não acrescente dependências, não altere schema, segurança ou contratos para acomodar conteúdo. Não modifique `.env`, credenciais, tokens, chaves, contas, entitlement, RLS, notas ou progresso de alunos. Não copie arquivos de ambiente para um checkout de build/deploy.

O PRO Legis está fora deste lote. Sua publicação automática sem revisão editorial é decisão expressa do proprietário já implementada; não restaure fila, revisores ou aprovação humana nesse módulo. O trabalho aqui é a revisão solicitada dos **Resumos**, com proteção técnica contra concorrência.

## Revisão integral e fundamentação

1. Leia integralmente os dois textos atuais, títulos, hierarquia, tabelas, fórmulas, exemplos, callouts, mnemônicos, diagramas, gráficos e cartões associados. Registre os componentes ausentes como zero; não invente contagens ou crie componentes apenas para preencher uma lista.
2. Verifique erros, desatualizações, contradições, redundâncias, omissões relevantes, relações equivocadas entre regimes e limites de aplicação. Compare o que o título promete com o conteúdo entregue.
3. Confira legislação consolidada e atos aplicáveis em fontes oficiais atuais: Planalto, Receita Federal, Diário Oficial, STF/STJ e demais órgãos competentes. Para jurisprudência, confira julgamento, alcance, modulação e situação processual relevante. Use a data real de conferência.
4. Neste tema, examine especialmente alterações normativas, regimes, transições da reforma tributária, fatos geradores, bases, alíquotas, contribuintes, créditos, exceções e efeitos temporais que afetem as afirmações efetivamente presentes. Não suponha revogação geral nem aplique regra futura como se já produzisse todos os efeitos.
5. Fonte de texto legal é o documento oficial externo. Resposta de IA e corpus parcial importado no PRO Legis não substituem fonte autoritativa.
6. Registre cada achado: seção/componente, trecho, problema, veredito, fonte com URL, dispositivo/decisão, data de conferência e correção proposta. Diferencie confirmado, parcialmente confirmado, refutado e inconclusivo.
7. Preserve a identidade e o escopo didático do material. Em cálculos, explique dados/unidades, fórmula, substituição, operações, resultado e interpretação; confira os números independentemente. Não use concordância entre dois textos de IA como prova.
8. Se o lote não comportar uma omissão extensa, registre-a explicitamente. Dúvida necessária ao aceite mantém o lote parcial; não transforme dúvida em afirmação categórica.

## Preparação, escrita e concorrência

1. Consulte o estado atual antes da primeira escrita. Preserve pré-imagem suficiente para reconstruir o conteúdo, componentes, identidades, vínculos e revisões. Fora do lote, compare identidades/revisões/hashes necessários à preservação, sem contabilizar esses textos como revisados editorialmente.
2. Preserve `topic_id`, `section_id`, `content_unit_id`, `stable_key`, títulos e ordenação salvo correção justificada dentro do lote. Preserve vínculos e alterações preexistentes.
3. Crie artefatos novos e identificáveis para este recorte, em uma pasta própria `tributos-05-06-<data>-<versao>` sob a disciplina. Não sobrescreva recibos anteriores.
4. O mecanismo anterior utiliza `createStore.cas` e `apply` de `orquestracao-03-54/saneamento-onda-5/executar-onda5.mjs`, com manifesto/pré-imagem e revisão esperada. Examine a implementação vigente e utilize o mecanismo existente. Os scripts de Tributos 01–04 são referência histórica: **não execute seus modos prepare/apply/reconcile nem seus scripts de fechamento como se fossem deste lote**.
5. Resolva imports e caminhos absolutos contra checkouts verificados. Os espelhos de evidência podem conter caminhos antigos e não são automaticamente executáveis em qualquer pasta.
6. Faça dry-run e as verificações técnicas antes da aplicação. Confira outra vez as revisões imediatamente antes de gravar. Na publicação use CAS por identidade e `current_revision_id` esperado.
7. Em conflito, não use força, upsert desprotegido ou troca automática da revisão esperada para sobrescrever uma edição concorrente. Interrompa a escrita afetada, registre a divergência e reconcilie o que já foi aplicado.
8. Duas chamadas sequenciais não são uma transação única. Mantenha diário com confirmação por seção. Em falha intermediária, registre aplicação parcial e confira o banco antes de qualquer retentativa. Não reaplique a seção já confirmada.
9. Após qualquer escrita, releia o banco independentemente, confira conteúdo, componentes, IDs, vínculos, revisões e hashes; valide a preservação do recorte externo e das disciplinas aceitas. Não confunda validação local com aplicação ou reconciliação.

## Verificações proporcionais

- Valide os contratos JSON e a renderização real pelos componentes existentes.
- Para cada conteúdo visual alterado, confira Light, Dark e Sepia em celular e desktop, legibilidade, hierarquia, tabelas, fórmulas, overflow, cartões, callouts e mnemônicos. Registre resultados efetivamente observados.
- Mermaid permanece client-only, `securityLevel: strict`, sem comandos interativos/configuráveis e com sanitização existente. Se alterar mapas, valide parsing, payloads maliciosos, zoom, overlay e fallback.
- Reutilize os verificadores atuais; não crie um renderer paralelo que esconda defeitos do aplicativo. Não acrescente uma biblioteca para resolver um ajuste de conteúdo.
- A conferência com conta de aluno está dispensada neste programa de Resumos. Evidência local não deve ser chamada de smoke autenticado. Registre o que foi ou não executado.
- Se alterar código, leia antes a documentação local pertinente do Next instalado e execute lint, tipos, testes e build aplicáveis. Uma mudança de conteúdo não autoriza uma refatoração ampla.

## Entrega, Git e publicação

1. Atualize o relatório 40 e o checkpoint, registrando seções/componentes examinados, achados, fontes, antes/depois, testes, estado de aplicação, reconciliação, preservações e pendências.
2. Atualize a linha da fila, plano, changelog e espelhos somente com avanço comprovado. As duas seções aceitas permitem avanço de referência de 9/31 para 11/31; isso depende da conferência real. A disciplina inteira continua parcial enquanto restarem os demais tópicos.
3. Preserve o histórico documental; deixe o estado vigente claramente no início. Confira igualdade dos espelhos necessários. O repositório editorial pode não ter remoto: confira e não invente um. Registre o commit local e espelhe a entrega no checkout Git adequado do site conforme o fluxo vigente.
4. Use worktree isolada se o checkout principal estiver sujo. Faça commits atômicos no padrão canônico e push conforme `AGENTS.md`; confira o SHA remoto. Não altere histórico nem misture mudanças de outros trabalhos.
5. Contexto de deploy: a falha antiga de CommonJS foi corrigida por `9bd15e3`, com override restrito a `docs/revisoes-resumos/**/*.cjs`. O deploy ativo de referência do site é `6b0afac63fffcacd450406e0`. O aplicativo Legis tem deploy separado `6b0af3d0f6ad47bff5ff8d77`. Revalide esses dados quando necessário; não são garantia de estado futuro.
6. Se um push disparar deploy, acompanhe o projeto correto e leia o log de qualquer falha. Não declare publicação de aplicação apenas pelo push. Não reexecute builds de commits antigos nem reaplique conteúdo para corrigir um problema de CI. Consulte `docs/AUDITORIA_FALHAS_NETLIFY_2026-11-28.md` para distinguir causas históricas já resolvidas.
7. Na resposta final, informe o que foi examinado, correções ou ausência justificada de mudanças, arquivos/commits, aplicação e reconciliação, deploy quando aplicável, testes executados/pulados, limitações e pendências. Inclua um prompt curto para o próximo lote, **sem executá-lo**.

## Condição de parada

Ao finalizar este recorte de duas seções, **PARE**. Não inicie Controle Aduaneiro de Mercadorias, outra disciplina ou qualquer frente de PRO Legis/Questões. Se houver bloqueio real, entregue a parte comprovada e o motivo preciso, sem marcar o que falta como concluído.
