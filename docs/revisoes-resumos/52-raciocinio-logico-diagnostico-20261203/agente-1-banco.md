# Diagnóstico cadastral — Raciocínio Lógico

**Consulta:** 2026-12-03, 22:35–22:37 (America/Sao_Paulo; timestamps do cliente em UTC: 2026-12-04T01:35:43Z e 01:36:34Z).

**Método:** leitura somente pelo Supabase client do projeto (`@next/env` carregando a configuração local de `C:\PRO\site`, sem exibir valores), usando consultas SELECT em `topics`, `sections`, `question_topic_relations`, `questions`, `topic_discipline_relations`, `disciplines`, `subtopics` e `topic_id_redirects`. Nenhuma operação de escrita foi chamada. As relações de questões foram contadas por tópico e os destinos de todas as 47 relações foram conferidos em `questions`; IDs e conteúdo das questões não foram exportados.

## Identidade e estado ativo

| Tópico | Estado cadastral | Seções físicas | Ativas | Arquivadas | Questão–tópico | Vínculo de disciplina | Subtópicos | Redirects incidentes |
|---|---|---:|---:|---:|---:|---|---:|---:|
| `raciocinio-logico` — referência preenchida | Ativo; ordem 4 | 6 | 6 | 0 | 23 | 1, primário, Raciocínio Lógico | 0 | 0 |
| `proposicoes-e-conectivos-logicos` | Ativo; ordem nula | 0 | 0 | 0 | 3 | 1, primário, Raciocínio Lógico | 0 | 0 |
| `tabelas-verdade-e-equivalencias-logicas` | Ativo; ordem nula | 0 | 0 | 0 | 5 | 1, primário, Raciocínio Lógico | 0 | 0 |
| `estruturas-logicas-e-diagramas-logicos` | Ativo; ordem nula | 0 | 0 | 0 | 16 | 1, primário, Raciocínio Lógico | 0 | 0 |

“0” em seções e subtópicos é resultado de consultas sem filtro de arquivamento sobre as linhas dos tópicos correspondentes; portanto, nenhum registro físico foi encontrado, e não apenas nenhuma seção ativa. Os três tópicos vazios, porém, **não estão sem uso cadastral**: preservam juntos 24 vínculos de questão. Os 47 vínculos de questão nos quatro tópicos apontam para 47 questões existentes, sem relação órfã; não foram exportados IDs nem conteúdo. A consulta não classificou as questões por eventual status de publicação/arquivamento.

Cada tópico tem exatamente um vínculo disciplinar, marcado primário e apontando à disciplina Raciocínio Lógico. A consulta por ambos os lados (`old_topic_id`/`new_topic_id`) não encontrou redirecionamentos envolvendo qualquer dos quatro IDs.

## Seções e recibos

O tópico preenchido tem seis seções ativas, em ordem 0–5. A seção 01 permanece ativa. As cinco revisões seguintes foram localizadas nos recibos das iterações 04 e 05, ambos `completed`, com `rowsAffected: 1`; as cinco revisões registradas nos recibos coincidem com `current_revision_id` lido agora:

| Seção | Recibo | Situação | Revisão viva = recibo |
|---|---|---|---|
| `raciocinio-logico-sec-02` | Iteração 04 | Confirmada | `c16cf6a7-a791-4153-aa76-d3cad995d719` |
| `raciocinio-logico-sec-03` | Iteração 04 | Confirmada | `7093969b-f0c4-4454-8f13-2ef3cdf8b14e` |
| `raciocinio-logico-sec-04` | Iteração 04 | Confirmada | `d47057b6-c001-4213-bc2d-7d358c099374` |
| `raciocinio-logico-sec-05` | Iteração 05 | Confirmada | `f5a2c07e-1543-4320-97ee-55833e184848` |
| `raciocinio-logico-sec-06` | Iteração 05 | Confirmada | `8369f6fa-d066-4bee-a33d-b657ee42c08d` |

Os checkpoints 04 e 05 registram a mesma cobertura: seções 01–04 examinadas na iteração 04 (01 mantida; 02–04 retificadas) e 05–06 retificadas na iteração 05. A leitura viva confirma o estado das seis seções e as cinco revisões com recibo. A conferência confirma o cadastro; **não decide** arquivamento, redirecionamento, reatribuição de questões ou mudança de título/ordem. Como os três tópicos vazios ainda têm relações próprias de questões, qualquer decisão editorial futura deve tratar esses vínculos explicitamente antes de eventual alteração cadastral.

## Evidências e hashes

- Checkpoint iteração 04: `iteracao-04-exatas/CHECKPOINT-MICRO-LOGICA.md` — SHA-256 `926610D18DD9E630FE434E5FB6958AC51DD2FA357E1C3E813B0AF360A455B922`.
- Checkpoint iteração 05: `iteracao-05-exatas/CHECKPOINT.md` — SHA-256 `D58AB7661B55A0F6D6A0867E652B711501973258654F2EA15AE2CB774DEA8D13`.
- Recibo iteração 04 (`publicacao-micro-logica/aplicacao-recibo.json`) — SHA-256 `FAE3DEF00E57E05B2D314B32AC4C4CB1E43CF7B8DE6940E3BE6CD450692F8C36`.
- Recibo iteração 05 (`publicacao/aplicacao-recibo.json`) — SHA-256 `7B9573B52FCFCF10899CB590993EF20E9E4241CFB35D11D10704B1582941FBBF`.
- Fotografia prévia `52-raciocinio-logico/diagnostico-codex-topicos-vazios/leitura-ativa.json` (capturada em `2026-12-04T01:33:43.792Z`, sem escrita) — SHA-256 `909510AF22A57EF4987CBD5E19951151EEF85D2946046D396EB904E0C6E49FEA`. Sua identidade, contagens e revisões relevantes foram comparadas com a consulta viva deste diagnóstico.

**Limites:** contagem e existência dos destinos das relações foram verificadas, mas o status editorial individual das questões não foi consultado. Nenhuma inferência sobre intenção editorial pode ser extraída apenas da ordem nula ou da ausência de seções.

**Controle local:** branch `revisao/onda-5-retomada`; checkout já estava sujo com alterações preexistentes (incluindo `workflow_onda.py` e numerosos artefatos não rastreados). Não foram alterados por este diagnóstico.
