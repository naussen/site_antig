## 2026-12-31 — Listas de preferências
- Disciplinas em lista compacta com rolagem própria. Barras de rolagem mais visíveis nas disciplinas e nas leis em destaque.

## 2026-12-30 — Questões compartilhadas entre cadernos
- Migration 059 acrescenta vínculos editoriais explícitos com número por caderno e ID de questão compartilhado. Provas anteriores pesquisa os cadernos e abre o índice exato de cada um, preservando respostas e marcações da conta.

## 2026-12-30 — Preferências e provas anteriores
- PRO Questões como destino após login. Salvar disciplinas mantém o aluno nas configurações.
- Busca de provas por cargo, órgão, banca e ano no catálogo disponível, com seis sugestões e índice por caderno. A busca de questões também permite transferir o termo para provas anteriores.
- Diagnóstico das limitações para questões comuns a vários cargos em docs/controle/2026-12-30-provas/VINCULOS.md.

## 2026-12-30 — Cadastro de 6 disciplinas faltantes no catálogo de questões (Migration 058)
- Migration 058 insere de forma idempotente em `public.disciplines` (`status = 'active'`) as 6 disciplinas canônicas ausentes (`historia`, `ciencias-atuariais`, `direito-digital`, `direito-urbanistico`, `legislacao-do-ministerio-publico` e `financas-corporativas`), elevando o catálogo ativo de 84 para 90 disciplinas sem criar linhas vazias em `public.topics`.

## 2026-12-30 — Notas e realces
- Janelas de notas e realces no painel, com acesso direto às páginas preservado.
- Na leitura, fechar notas mantém o rascunho na seção. Os realces permitem pesquisar por trecho, filtrar por cor e retornar ao texto.

## 2026-12-29 — Publicação de questões sem comentários e expansão de +1.704 questões oficiais
- Migration 057 ajusta `private.validate_published_question` e `public.get_question_answer` (`LEFT JOIN public.question_explanations`) para permitir publicar questões válidas (1 disciplina primária ativa, opções válidas e gabarito definitivo obrigatório — zero anuladas) com `explanation_markdown = null`, preservando `public.question_explanations` intacta para preenchimento futuro.
- Pipeline determinístico 100% local (custo zero, trava hard kill-switch contra Vertex AI) adicionou, auditou (`order=id.asc`) e publicou 1.704 novas questões oficiais inéditas (Cebraspe e FGV, áreas Fiscal, Controle, Judiciária e Policial), elevando o acervo publicado no site de 1.025 para 2.729 questões.

## 2026-12-29 — Painel do aluno e revisão
- Disciplinas em janela com busca, atalhos de conta e assinatura, estatísticas, notas, realces, erros e questões marcadas com REVISAR! por disciplina.
- Prova semanal com diagnóstico e plano por assunto. Respostas e marcações na conta, retomada e plano no navegador por conta, caderno e semana.

## 2026-12-29 — Preferências de módulos
- Filtros e provas anteriores no PRO Questões, escolha de abertura por conta e configuração de até cinco leis em destaque além da Constituição. Remoção do botão Início no menu autenticado.

## 2026-12-29 — Degustação do acervo
- Capa com leitura e prática do PRO Resumos. Três seções públicas e sete flashcards na amostra, sem acesso direto ao banco.

## 2026-12-29 — Reenvio de resposta em Questões
- Ao repetir a mesma resposta depois de uma falha de conexão, o cartão aberto reutiliza a tentativa. Trocar de alternativa cria outra tentativa.

## 2026-12-29 — Login diário
- A entrada reaproveita a sessão Google válida. O código administrativo vale por 24 horas na mesma sessão, sem extensão ao renovar o acesso.

## 2026-12-29 — Acervo gratuito
- 30 resumos em três disciplinas, 60 questões comentadas, referências oficiais, índice e navegação por matéria. Revisão automatizada.

## 2026-12-28 — Resumos gratuitos
- Identificação pública da página inicial para verificação no Bing Webmaster Tools.
- Três páginas públicas de Direito com exemplos, seis questões comentadas e fontes legais. A inicial, os guias e o mapa do site apontam para os três endereços. O acervo completo mantém a exigência de acesso ativo.

## 2026-12-28 — Busca orgânica
- Página inicial e amostra com títulos descritivos, links para estudo sem cadastro e identificação da amostra como material educacional gratuito.
- Roteiro de 30 minutos e caderno de erros nos guias. Imagens dimensionadas para a tela e menos carregamentos antecipados.

## 2026-12-28 — Degustação de lançamento

- Página inicial com questão interativa, amostra e oferta de um mês gratuito sem renovação.
- Ativação exige Google e SMS brasileiro, condicionada à migração 056 e à configuração do provedor.

## 2026-12-26 — Estabilização do ambiente compartilhado

- A G2 retira cópias locais e material de auditoria da varredura do projeto e atualiza dependências indiretas sinalizadas na auditoria de produção.

## 2026-12-17 — Origem opcional nos flashcards do PRO Resumos

- A API e a CLI de importação aceitam cartões Certo/Errado sem metadados de prova. A fonte de prova é validada quando informada. A aprovação do conteúdo continua exigindo auditoria editorial.

## 2026-12-17 — Caminhos das correções históricas

- Os scripts de Administração Pública, Análise de Balanços e Direito Administrativo localizam a pasta de trabalho ao lado do repositório do Site.

## 2026-12-16 — Portabilidade do site

- Documentados a instalação em outro computador, o mapa dos módulos e o fluxo de edição e importação de conteúdo.
- Backup e campanha de questões passaram a localizar o clone em uso. O ambiente local do Supabase aponta para os callbacks das duas aplicações e deixa o conteúdo para importação.
- A verificação visual do GitHub usa Node.js 22, a mesma versão principal do verificador de release.
- A preparação de questões PDF reconhece Matemática Financeira quando o catálogo oferece um único tópico e o enunciado contém evidência específica.

## 2026-12-06 — Direito Processual Penal Militar

## 2026-12-09

- PRO Legis: migração 055 protege a importação de rascunhos e restaura revisão e publicação humanas com MFA e auditoria.

- Revisado o resumo de origem e publicados os quatro módulos com 27 seções sobre IPM, competência, ação penal, cautelares e recursos. O catálogo e o leitor autenticado foram conferidos.

## 2026-12-06 — Direito Penal Militar

- Revisado o resumo de origem contra o Código Penal Militar vigente. Primeira publicação dos quatro tópicos da disciplina com 34 seções, conferidas no catálogo e no leitor autenticado.

## 2026-12-06 — Legislação Penal Especial

- Concluída a auditoria das 112 seções ativas de Legislação Penal Especial. Publicadas e reconciliadas correções em 69 seções, com preservação dos identificadores. Os 36 endereços do catálogo foram conferidos no site autenticado.

## 2026-12-06 — Contabilidade Pública

- Preparado o primeiro material dos cinco tópicos de Contabilidade Pública, com 30 seções sobre regimes contábeis, demonstrações, patrimônio, PCASP e SIAFI. O catálogo autenticado seguia com zero seções. O pacote passou na validação de importação local e em 180 verificações de renderização no Chrome. A importação administrativa está pendente.

## 2026-12-05 — Auditoria de Português

- Revisadas as 37 seções do catálogo e preparados 10 arquivos que totalizam 57 seções, com subdivisões de Morfologia, Sintaxe, Outros Tópicos e Redação Oficial e conteúdo para os quatro tópicos vazios. O pacote conserva os identificadores atuais. A importação administrativa e a publicação dos cartões revisados estão pendentes.

## 2026-12-05 — Segurança do Release gate

- Atualizado o DOMPurify para 3.5.1 para corrigir os alertas de segurança que bloqueavam a auditoria de dependências de produção. O Mermaid exibe a mensagem de erro existente se a limpeza do diagrama não devolver um fragmento.

## 2026-12-05 — Auditoria de Matemática

- Revisadas as duas seções ativas. Corrigidos o exemplo de Cramer, hipóteses de proporcionalidade, trigonometria e combinatória, e a formatação de fórmulas e tabelas de Matemática Básica.
- Site autenticado conferido em desktop e celular nos três temas. Ensaio local do material corrigido aprovado em 12 casos. O pacote revisado foi subdividido em nove seções, preservando os dois IDs existentes. Três tópicos seguem sem seções e a atualização do conteúdo no banco aguarda importação administrativa.

## 2026-12-02 — Penal Especial: Estatuto do Desarmamento 05–06 concluído

- Corrigidas penas e efeitos jurisprudenciais dos arts. 13, 15, 17 e 18; diferenciadas hediondez, fiança e liberdade provisória; atualização das majorantes dos arts. 19, 20 e 21-A, destinação do art. 25 e BNPB. Mermaid corrigido e tabela jurídica inválida substituída por comparação das hipóteses legais.
- Duas operações CAS publicadas e reconciliadas; 110 seções externas, vínculos, Aduaneira 31/31, Finanças 7/7, Ética 20/20 e macro vazio preservados. Validação visual pós-publicação: 12/12 casos.
- Penal Especial: 34/112 revisadas, 78 pendentes, disciplina parcial. Evidência em `docs/progresso-geral-20261128/evidencias/desarmamento-05-06-20261202.json`; banco publicado separadamente. Push documental `0128900` em `main`; consulta Netlify não mostrou deploy desse commit. Último deploy observado `ready`: `6b0e48e` (`ba8c505`, 01/12).

## 2026-12-01 — Legislação Penal Especial: Estatuto do Desarmamento 01–04 concluído

- Quatro seções publicadas e reconciliadas por CAS; título OCR da sec-04 corrigido para “Dos Crimes e das Penas”. Revisões `87d311e9-6ada-4575-956e-7f83c7f6033e`, `d052d827-4120-4547-a5b3-4b8acd61c426`, `f8da65dc-013e-49f9-80c5-17f68c8654ae` e `a2ad2593-0e70-41bc-ad4e-37d7a29e019c`. Validação no leitor real:24/24 Light/Dark/Sepia × 375/1200, 300 comparações de células, rolagem horizontal testada, zero overflow da página e zoom/overlay do mapa em6 casos. Reconciliação confirmou112 seções, vínculos e preservação externa, inclusive 05–06, Aduaneira31/31, Finanças7/7 e Ética20/20. Penal Especial:32/112 revisadas,80 pendentes, permanece parcial. Fontes oficiais, dispositivos, estados jurisprudenciais, pré-imagem, dry-run, CAS negativo, recibos e hashes: `docs/progresso-geral-20261128/evidencias/desarmamento-01-04-20261201.json`. Publicação no banco; deploy da aplicação não realizado por esta publicação.

## 2026-12-01 — diagnóstico de Legislação Penal Especial: Estatuto do Desarmamento 01–04

- Relatório45 e recorte coerente de quatro seções do primeiro tópico pendente de Legislação Penal Especial (`lei-10-826-03-estatuto-do-desarmamento-sec-01` a `04`, `sort_order = 1`, reservando `05–06` juntas para o lote seguinte e pospondo para o fim do tópico a decisão sobre o rótulo macro vazio `estatuto-do-desarmamento-lei-10826`) registrados: `4` textos, `5` callouts, `1` mapa Mermaid e `2` tabelas examinados integralmente contra fontes primárias vigentes em `01/12/2026` (`Lei 10.826/2003` atualizada com `Leis 14.967/2024`, `15.306/2025` e `15.358/2026`; `Decreto 11.615/2023` e `Decreto 12.345/2024`; `Lei 8.072/1990`; Portal PF/Sinarm-CAC; precedentes STF/STJ), identificando erros materiais, contradições, desatualizações e omissões (`DES-01-*` a `DES-04-*`, incluindo Abin no Sinarm, polícias legislativas estaduais/CLDF, Auditores RFB/AFT apenas em serviço, `ADI 5.157/STF`, segurança orgânica `Lei 14.967/2024`, competência do MJ/PF para segurança de estrangeiros no `art. 9º`, porte de trânsito e migração CAC → PF, título corrompido da `sec-04` e omissão das penas e do `art. 16, § 2º` hediondo). `SELECT` confirmou preservação integral de Legislação Aduaneira aceita em `31/31` (incluída `infracoes-e-penalidades-aduaneiras-sec-01` em `f044634f-858b-434f-9979-ca10f657b66d`), das `28` seções já publicadas e `84` pendentes de Penal Especial (`full_discipline_sha256 = 4b69428826475408d6578cf333e6ab5e9b846d20f3a865e3ee23d8962a9692f8`), de Finanças `7/7` e de Ética `20/20`. Zero escrita no banco; fila mantida em `27 [x] / 22 [~] / 5 [ ]`; editorial `7e455ed`; commit documental com `[skip ci]` sem alteração de aplicação.

## 2026-12-01 — Legislação Aduaneira: pendência visual de Infrações 01 encerrada

- Confirmado que as tabelas da proposta eram draft-only; o conteúdo publicado e o original não continham tabelas e a informação comparativa está preservada em prosa. Corrigido, por espaçamento em torno das barras, o texto indivisível do art.735 que causava overflow móvel. Validação do leitor real: 24 casos Light/Dark/Sepia × 375/1200 para conteúdo publicado e fixture real de duas tabelas, células integralmente conferidas, rolagem interna de233px no celular, zero overflow de página; zoom/overlay do mapa em6 casos. CAS de uma linha e reconciliação: revisão `f044634f-858b-434f-9979-ca10f657b66d`, manifesto `d05af79a06b6ad1a8ce61e07d498cfb82a25cf2f54663ae45ba47cc19cdf2261`; preservadas outras30 seções, vínculos, Finanças7/7 e Ética20/20. Cobertura31/31; aceite da versão registrado; não houve alteração de código da aplicação; o push documental acionou separadamente o deploy automático Netlify `6b0e47ccb94c39c27fb7feec`, concluído `ready` em produção.

## 2026-11-29 — Legislação Aduaneira: Regimes Aduaneiros09–12 concluídos

- Publicadas quatro seções com proteção CAS; tópico Regimes concluído em12/12. Reconciliação confirmou30/31 seções da disciplina, vínculos e 27 revisões externas preservados, além de Finanças7/7 e Ética20/20. Apenas Infrações01 permanece pendente. Publicação no banco; nenhum deploy da aplicação.

## 2026-11-29 — Legislação Aduaneira: Regimes Aduaneiros01–04 revisadas

- Quatro seções iniciais do Tópico4 (`regimes-aduaneiros-sec-01` a `04`) examinadas, corrigidas, publicadas com quatro CAS por revisão esperada e reconciliadas: reconstrução dos mapas Mermaid corrompidos das seções01 e03 e limpeza/correção material do mapa da04; reposicionamento do prazo prevalente de contrato de serviço por prazo certo de relevante interesse nacional (RA, art.307, §§2º–3º), condição do AFRMM (art.309) e resíduos economicamente utilizáveis (arts.312–313); retificação das garantias (incluindo depósito em dinheiro no art.759) e do rito de cobrança do Termo de Responsabilidade (RA, arts.758–766: conversão em renda restrita ao depósito em dinheiro no art.761, §1º, I, e intimação em30 dias do responsável e do fiador/seguradora na dispensa, fiança ou seguro aduaneiro no inciso II e §2º, reservado o Auto de Infração por AFRFB do art.766 às penalidades/ajustes posteriores); tabela completa das7 modalidades de Trânsito Aduaneiro (art.318, I a VII) e beneficiários do art.321 (Decreto10.550/2020), transbordo/baldeação/redestinação (art.335) e correção do art.345, §2º ("Em qualquer caso", na origem ou percurso) e da conclusão com baixa do TR (arts.316, 343–344 e352; suspensão IBS/CBS na LC214/2025, art.84); condição cumulativa de mercadorias regularmente declaradas e mantidas a bordo na dispensa de procedimento do art.320 (I a IV) em contraste com o trânsito simplificado de passagem do art.319; inclusão de PIS/Pasep e Cofins internos e prazos (DI/NF até2 anos; validade1+1 ano) no Drawback Integrado Isenção (Lei12.350/2010, art.31; Portaria SECEX44/2020), Drawback de Serviços NBS (Lei11.945/2009, art.12-A, pelas Leis14.440/2022 e LC216/2025; Portaria SECEX418/2025), competência DECEX (Portaria SECEX295/2024), reparo/criação/cultivo/extrativismo também na isenção (art.393-B, I), embalagens de transporte (Portaria SECEX216/2022), resíduos até5% (art.401), substituição fungível (art.402-A), Simples Nacional na importação vs. vedação interna, transição da LC214/2025 (arts.90–91: apenas suspensão para IBS/CBS) e Súmula569/STJ; restrição do Drawback Fornecimento no Mercado Interno (licitação internacional, art.386-B; Portaria SECEX44/2020, arts.81–84) exclusivamente à suspensão e à importação, diferenciando-o do Drawback Embarcação (suspensão até7 anos e isenção1+1 ano), discriminação genérica (>900 insumos/encomenda singular, vedado fracionamento na Portaria SECEX358/2024) e incidentes em30 dias com transferência de regime; e correção dos prazos da Admissão Temporária na Suspensão Total (regra geral de até1 ano, prorrogável até5 anos no total — RA, arts.307 e361; IN RFB1.600/2015, arts.9º e37 — vs.6+6 meses restrito ao REB sem contrato e90/180 dias para brasileiro no exterior) e na Utilização Econômica (1% ao mês pelo prazo do contrato de arrendamento operacional/aluguel/empréstimo, prorrogável até100 meses, nova concessão sem saída física no art.374, dispensa Repetro/GNL até2040 no art.376, I, e multa de10% do VA com mínimo de R$500,00 nos arts.367, 370 e709). Dez callouts, três mapas Mermaid e três tabelas validados; Jurisdição01–05, Tributos01–06 (com complemento06), Controle01–07, demais9 seções, vínculos, Finanças7/7 e Ética20/20 preservados.24 visuais finais,18 zoom/overlay,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/progresso geral/fontes/recibos espelhados; editorial `baca4e5`. Avanço parcial22/31; fila26[x]/23[~]/5[ ]; nenhum próximo lote iniciado.

## 2026-11-29 — Legislação Aduaneira: Controle Aduaneiro de Mercadorias05–07 revisadas (Tópico3 completo)

- Três seções finais do Tópico3 (`controle-aduaneiro-de-mercadorias-sec-05` a `07`) examinadas, corrigidas, publicadas com três CAS por revisão esperada e reconciliadas, concluindo `7/7` seções do Tópico3: separação entre informação federal do AFRMM (Lei10.893/2004, art.12; RA, art.575) e comprovação/exoneração estadual do ICMS inclusive na entrega antecipada (LC87/1996, art.12, IX e §§2º–3º; RA, art.576, afastando dispensa pelo Ministro da Fazenda), documentos obrigatórios do art.54 da IN SRF680/2006 (conhecimento assinado por procurador no ADI RFB2/2020), registros/guarda quinquenal e vedação de exigir o CI pelo depositário (arts.55–57), retificação no despacho antecipado (Portaria Coana70/2022) e entrega fracionada terrestre em30 dias (arts.61–62); caráter pós-desembaraço seletivo, marcos de5 anos (registro da DI ou registro de exportação/DU-E) e conclusão na ciência ao interessado na revisão aduaneira (RA, art.638, §§1º–3º); rol completo de entrega antecipada (arts.47 e62-F da IN SRF680/2006; IN RFB1.356/2013; OEA-C2, ZPE e Termo de Guarda na Duimp/LPCO); regime geral da exportação (RA, arts.580–596) articulado à DU-E integrada ao SPED/NF-e e CCT/LPCO (IN RFB1.702/2017), dispensa física de NF-e/DANFE (art.18), ACD como fim da espontaneidade (arts.56–57), correção cronológica do fluxo no mapa Mermaid (Desembaraço na Unidade de Despacho antes da Unidade de Embarque/CCE e Averbação/SPED), distinção entre Embarque Antecipado (art.96: DU-E antes do embarque) e Despacho a Posteriori (art.102: DU-E após a saída efetiva), pagamento prévio de multas na reexportação (art.592), quatro formas de cancelamento da DU-E (15 dias sem ACD), Casos Especiais saneados (arts.597–637: PF vs. MS/ANVISA, retenção de marca por10 dias úteis, MCTI vs. CNEN, biodiesel até6 meses, DDT, ANM no Processo de Kimberley pela Lei13.575/2017, ADPF101/STF sobre pneus usados/remoldados e bens usados na Portaria SECEX249/2023) e salvados/abandono/avaria/extravio com matriz da quebra a granel superior a1% (II sobre toda a falta no art.72, §4º, vs. IPI e PIS/Cofins apenas sobre o excedente nos arts.238, §4º, e251, §3º). Sete callouts, três mapas Mermaid e duas tabelas validados; Jurisdição01–05, Tributos01–06 (com complemento06), Controle01–04, demais13 seções, vínculos, Finanças7/7 e Ética20/20 preservados.18 visuais finais,18 zoom/overlay,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/progresso geral/fontes/recibos espelhados; editorial `115b847`. Avanço parcial18/31; fila26[x]/23[~]/5[ ]; nenhum próximo lote iniciado.

## 2026-11-28 — Legislação Aduaneira: Controle Aduaneiro de Mercadorias01–04 revisadas

- Quatro seções do Tópico3 (`controle-aduaneiro-de-mercadorias-sec-01` a `04`) examinadas, corrigidas, publicadas com quatro CAS por revisão esperada e reconciliadas: competência fazendária/extrafiscal (CF, art.237), universalidade do despacho com retorno de desnacionalizadas (art.543, parágrafo único), subsistência/confissão de dívida (art.549; DL37/1966, art.44, parágrafo único), distinção entre inviolabilidade absoluta da mala diplomática (CVRD, Art.27, §3º) e inviolabilidade relativa da mala consular (CVRC, Art.35, §3º), rito sumário da urna funerária (art.548), transição faseada DI→Duimp (Portaria Coana165/2024), separação entre documentos obrigatórios do art.553, caput, e exigíveis conforme o caso (romaneio com multa de R$500,00 no art.728, VIII, 'e', idiomas GATT na fatura, prova de origem/15 dias Mercosul, transação no canal cinza e guarda por 5 anos no art.70 da Lei10.833/2003), limites temporal e material da denúncia espontânea (DL37/1966, art.102, §§1º e 2º), verificação prévia (IN SRF680/2006, art.10), tabela completa de prazos de abandono (arts.546 e 642–644), quatro canais por gerenciamento de riscos + Canal Único da Duimp + quebra de jurisdição/prioridade OEA, conferência em ZS no estabelecimento do importador (art.565, §1º), representação pelo transportador/prepostos (art.566, §§2º e 3º), bagagem consular permanente (art.567), interrupção do despacho (art.570) e regime integral do desembaraço aduaneiro (arts.571–575, 577 e 579–579-A: CI, litígio com garantia e vedações do art.48, §11, da IN SRF680/2006, AFRMM, decisão judicial não transitada no art.573, devolução/destruição obrigatória de mercadorias nocivas no art.574 e cancelamento da DI/Duimp sem exclusão de infrações no art.577). Seis callouts, três mapas Mermaid e uma tabela atualizados; Jurisdição01–05, Tributos01–06 (com complemento06), Controle05–07, demais13 seções, vínculos, Finanças7/7 e Ética20/20 preservados.24 visuais finais,18 zoom/overlay,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/fontes/recibos espelhados; editorial `210e3e8`. Avanço parcial15/31; fila26[x]/23[~]/5[ ]; nenhum próximo lote iniciado.

## 2026-11-28 — conferência independente do complemento de tributos06

- Produção confere com a proposta publicada;30 seções externas, Finanças7 e Ética20 preservadas; deploy067c7d9 ativo/ready. Encerradas no progresso geral as duas pendências já corrigidas por d4e77b6. Quadro26/23/5 e Aduaneira11/31 inalterados; nenhum próximo lote iniciado e zero escrita no banco nesta auditoria.

## 2026-11-28 — Legislação Aduaneira: complemento da seção06 revisado e publicado

- Complemento dirigido exclusivo de `tributos-incidentes-no-comercio-exterior-sec-06` publicado com CAS único por revisão esperada (`f0ee64dd-fec2-4a26-b603-cb9458270e11` → `f087ac35-a1d4-4862-967a-e1f889ea2fc6`) e reconciliado conforme parecer independente (`1aeef64`): fundamento da noventena da CIDE-Combustíveis retificado no corpo e no segundo callout para `CF, arts. 149, caput, e 150, III, 'c'` c/c a exceção apenas anual do `art. 177, § 4º, I, 'b'`, retirando `art. 195, § 6º` (`ADU-06-CF-NOVENTENA`), e destinação ao auxílio-gás (`Lei 10.336/2001, art. 1º, § 1º, IV`) atualizada com a `Lei 15.348/2026` (*Auxílio Gás do Povo*) e a prorrogação de vigência da `Lei 14.237/2021` até `19/11/2031` pelo `art. 8º` na redação da `MP 1.400/2026`, em vigor e em tramitação congressual (`ADU-06-GAS-VIGENCIA`). Seção05 (`234be1f0-9b22-4c1b-911b-d56587fdcba3`), demais29 seções, recibos v1, vínculos, Finanças7/7 e Ética20/20 preservados.6 visuais finais,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/fontes/recibos espelhados; editorial `d4e77b6`. Avanço mantido em11/31; fila26[x]/23[~]/5[ ]; nenhum próximo lote iniciado.

## 2026-11-28 — reconciliação do progresso geral

- Corrigida defasagem da fila:26 aceitas/23 parciais/5 na fila. Incorporados aceites existentes03/07/15 e revisão parcial45(28/112), sem reaplicar conteúdo. Administração Pública mantém lacunas especializadas; Aduaneira mantém11/31 publicadas e dois achados pendentes na06 como próximo recorte. Censo atual543 tópicos/2.053 seções; três deploys publicados em estado ready. Relatório geral/checkpoint registram fases, fontes documentais, limites e pendências; zero escrita no banco.

## 2026-11-28 — parecer independente de Tributos 05–06

- Conferência somente leitura confirmou as duas revisões publicadas, preservação das outras 29 seções, Finanças 7/7 e Ética 20/20, 30 espelhos e deploy e639f17 ativo. Checagem jurídica dirigida identificou duas pendências na seção 06: fundamento constitucional da noventena da CIDE e prazo do auxílio-gás atualizado pela MP 1.400/2026 até 19/11/2031. Parecer, fontes, evidências e prompt de complemento registrados; nenhuma reaplicação, edição de conteúdo ou avanço para novo lote.

## 2026-11-28 — Legislação Aduaneira: Tributos no Comércio Exterior05–06 revisadas

- Duas seções finais do Tópico2 (`tributos-incidentes-no-comercio-exterior-sec-05` e `06`) examinadas, corrigidas, publicadas com dois CAS por revisão esperada e reconciliadas, concluindo `6/6` seções do Tópico2: fatos geradores e momentos de pagamento de bens vs. serviços na Lei10.865/2004 (não incidência de frete/serviços já computados no VA e quebra a granel cobrada apenas sobre o excedente a1%), precedente específico do STF na importação de bens (`RE559.937`/Tema1 vs. `RE574.706`/Tema69) e alíquotas/créditos (2,1% e9,65% + adicional Cofins de0,6% em2026 sem crédito;1,65% e7,6% com ISS e cálculo por dentro em serviços), solidariedade do adquirente por conta e ordem no art.6º, I, da Lei10.865/2004 em contraste com a LC227/2026 no II, regimes de suspensão/alíquota zero atualizados até2026 (REPES50% e REDATA pela Lei15.504/2026, RECAP50%, REIDI com armazenamento e mineração crítica pelas Leis15.269/2025 e15.506/2026, ZFM insumos+ativo, PADIS com fotovoltaicos/acumuladores pelas Leis14.968/2024 e15.503/2026 e PATVD revogado pela Lei14.968/2024 desde01/01/2025), substituição tributária de cigarros estendida a atacadistas (Lei10.865/2004, art.29) e dupla presunção de conta e ordem (art.296, parágrafo único), CIDE-Combustíveis com unidades m³ e tonelada, manutenção da noventena (CF, arts.177, §4º, I, 'b', e195, §6º), vacatio legis da Lei15.432/2026 para06/2027 e comercial exportadora (fim específico em180 dias), Taxa Siscomex atualizada pela Portaria ME4.131/2021 e IN RFB2.024/2021 (R$115,67 por DI + R$38,56 até2ª adição) sob o Tema1.085/STF (`RE1.258.934`) e transição da Reforma Tributária em01/01/2027 (ADCT, art.126; LC214/2025, art.542). Três callouts, duas tabelas e fórmulas atualizados; dois mnemônicos (`R -> S` e `P -> Alíquota 0%`), vínculos, Jurisdição01–05, Tributos01–04, demais20 seções, Finanças7/7 e Ética20/20 preservados.12 visuais finais,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/fontes/recibos espelhados; editorial `92c593f`. Avanço parcial11/31; fila23[x]/25[~]/6[ ]; nenhum próximo lote iniciado.

## 2026-11-28 — auditoria do histórico Netlify e passagem ao Antigravity

- Examinados os 105 deploys disponíveis nos três projetos e os 34 logs completos de falha: 28 casos de CommonJS, quatro de PyMuPDF/TJSP e dois de asserções estáticas antigas. Quatro causas já corrigidas no código vigente; três publicações ativas ready, sem necessidade de nova alteração de runtime ou banco. Verificações dirigidas: quatro testes Site/TJSP e 11 Legis aprovados; lint dos utilitários aprovado. Inventário por ocorrência em docs/AUDITORIA_FALHAS_NETLIFY_2026-11-28.json.
- Preparado prompt autocontido para o Antigravity executar exclusivamente Tributos Incidentes no Comércio Exterior 05–06, conforme relatório 40, com fontes oficiais, preservação de lotes, CAS, reconciliação e parada explícita. Nenhum lote de material iniciado por esta preparação.

## 2026-11-28 — correção do bloqueio de deploy Netlify

- Corrigida incompatibilidade do lint com quatro utilitários CommonJS arquivados em docs/revisoes-resumos: override específico de no-require-imports para arquivos.cjs dessa pasta. Demais regras e pipeline preservados; sem alteração de aplicação, dependências ou banco.
- Logs remotos dos deploys2f2d982 eadc0504 confirmaram os mesmos24 erros anteriores ao lote PRO Legis. Validação em checkout isolado: lint sem erros, tipos aprovados,290 testes aprovados/4 pulados e build webpack aprovado. Deploy9bd15e3/6b0afac63fffcacd450406e0 publicado e ativo; pipeline remoto aprovado (292 testes/dois pulados) e smoke HTTP pós-publicação aprovado. Diagnóstico e evidências em docs/DEPLOY_NETLIFY_CORRECAO_2026-11-28.md.

## 2026-11-28 — PRO Legis: publicação na importação

- Migration054 aplicada e registrada no banco compartilhado por decisão expressa do proprietário: importação atômica publica normas e cartões, sem fila ou aprovação editorial. Removidas RPCs e permissões editoriais; aliases antigos de importação mantêm compatibilidade com publicação automática.
- Backfill reconciliado:106 normas publicadas,107 versões publicadas,zero draft/reviewed;95.501 fragmentos com IDs/texto/hashes preservados e versões/pointers publicados anteriores intactos.13 registros de progresso e zero respostas preservados. Auditoria histórica retida em legis_import_audit. Nenhuma mudança nas tabelas de Resumos, contas, entitlement ou dados pessoais.
- Integração em PostgreSQL local: idempotência, rollback, imutabilidade, autorização RPC e isolamento entre dois usuários aprovados. Tipos de Legis pertencem ao aplicativo C:/PRO/legis; src/types/database.ts deste projeto não declara tabelas Legis e não foi alterado.

## 2026-11-28 — Legislação Aduaneira: Tributos no Comércio Exterior01–04 revisadas

- Quatro seções do Tópico2 (`tributos-incidentes-no-comercio-exterior-sec-01` a `04`) examinadas, corrigidas, publicadas com quatro CAS por revisão esperada e reconciliadas: nacionalização por despacho para consumo, extravio (malas postais vs. bagagens; exclusão de avaria no lançamento), sujeição passiva atualizada pela LC227/2026, capatazia interna (Decreto11.090/2022), MNI (50% II e 50% IPI sobre média+2 desvios-padrão), RTS atualizado pela Lei14.902/2024 e pela Lei15.502/2026 (conversão da MP1.357/2026) + Portaria MF1.342/2026 no PRC, cota autônoma de loja franca no RTE, RTU (25% Decreto6.956/2009), confissão de dívida na DI (LC214/2025, vigente desde01/01/2026), restituição proporcional de penalidades (art.111), exceções aos requisitos cumulativos e Ex-Tarifário objetivo, distinção imunidade vs. isenção de pesquisa científica, prazos de liberação de 3 anos (diplomático/ONU) vs. 5 anos (demais casos), não incidência do II na devolução antes da DI (art.71, IV), dispensa do IE pelo Ministro da Fazenda, cronograma de transição2026/2027/2029–2033 (EC132/2023) e fórmula/Tema643-STF do IPI-Importação. Nove callouts, três mapas, duas tabelas e fórmulas atualizados; mnemônico `ClaSSSificação e PoSSStal`, vínculos, Jurisdição01–05, Tributos05–06, demais20 seções, Finanças7/7 e Ética20/20 preservados.24 visuais finais,18 zoom/overlay,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/fontes/recibos espelhados; editorial `e17aa55`. Avanço parcial9/31; fila23[x]/25[~]/6[ ]; nenhum próximo lote iniciado.

## 2026-11-28 — diagnóstico de Legislação Aduaneira: Tributos no Comércio Exterior01–04

- Relatório40 e recorte coerente de quatro seções do Tópico2 (`tributos-incidentes-no-comercio-exterior-sec-01` a `04`, reservando `05–06` juntas para o lote seguinte) registrados:4 textos,9 callouts,3 mapas Mermaid,2 tabelas,2 ocorrências KaTeX (1 bug de `$` na `03`) e1 mnemônico examinados e confrontados com fontes primárias vigentes em28/11/2026, diferenciando regras atuais (LC227/2026 sobre conta e ordem/encomenda, LC214/2025 sobre confissão de dívida na DI desde01/01/2026, RTS/Lei14.902/2024 e alíquotas PRC desde12/05/2026, capatazia Decreto11.090/2022), regras futuras de transição (EC132/2023: CBS/IS/IPI-ZFM em2027 e ICMS/IBS em2029–2033) e conteúdo histórico exaurido (treinamento olímpico Lei10.451/2002;42,25% primitivo do RTU). SELECT confirmou preservação integral de Jurisdição Aduaneira01–05 publicada, das demais26 seções, de Finanças7/7 e de Ética20/20. Zero escrita no banco; achados/fontes/checkpoint espelhados; editorial `fadf8d8`. Avanço5/31 e fila23[x]/25[~]/6[ ] mantidos; sem início de revisão/publicação ou alteração de aplicação.

## 2026-11-27 — Legislação Aduaneira: Jurisdição Aduaneira01–05 revisadas

- Cinco seções do Tópico1 (`jurisdicao-aduaneira-sec-01` a `05`) examinadas, corrigidas, publicadas com cinco CAS por revisão esperada e reconciliadas: horários unilaterais/modalidades da fiscalização, licitação e sanções escalonadas de recintos alfandegados (advertência, suspensão em 365 dias e multa de R$ 10.000/dia), portos secos (25+10 anos, ADI 3.497/STF), mapa ramificado de recintos, veículos militares no transporte de mercadoria, hipóteses taxativas de perdimento do veículo (art. 688/Súmula 138-TFR), conhecimento original/carta de correção eletrônica e distinção extravio/acréscimo vs. avaria e prazo de 24h sem extrapolação. Onze callouts e um mapa atualizados; mnemônico `MANYfesto`, vínculos,26 seções dos tópicos02–05, Finanças7/7 e Ética20/20 preservados.30 visuais finais,6 zoom/overlay,4 payloads Mermaid maliciosos rejeitados, dry-run e CAS negativo aprovados;44 testes reutilizados. Relatório40/checkpoint/fontes/recibos espelhados; editorial `c9d99ca`. Avanço parcial5/31; fila23[x]/25[~]/6[ ]; nenhum próximo lote iniciado.

## 2026-11-26 — diagnóstico de Legislação Aduaneira: Jurisdição Aduaneira01–05

- Relatório40 e recorte do Tópico1 completo (`jurisdicao-aduaneira`, seções01–05) registrados:5 textos,11 callouts,1 mapa Mermaid e1 mnemônico confrontados com fontes primárias oficiais (CF/88, Decreto6759/2009, DL37/1966, Leis10833/2003,12350/2010,9074/1995,11508/2007, CTN, Manual RFB e ADI3497/STF);26 seções dos tópicos02–05 fora do lote. SELECT confirmou5 tópicos/31 seções iguais ao snapshot18/11, sem propostas locais antigas. Zero escrita no banco; Finanças Públicas7/7 e Ética20/20 aceitas preservadas. Achados/fontes/checkpoint espelhados; editorial `4e7c3f1`. Fila23[x]/24[~]/7[ ]; sem início de revisão/publicação ou alteração de aplicação.

## 2026-11-26 — aceite documental de Finanças Públicas

- Aceite da fotografia integral:1 tópico ativo/7 seções(6 corrigidas/publicadas e1 conferida sem edição),11 callouts,4 mapas,4 gráficos estruturados e5 tabelas; dois lotes e42 visuais válidos consolidados. Retificado `quant_charts_changed` para2 nos registros derivados e espelhos da05(dados/descrição no primeiro e descrição no segundo), preservando recibos históricos. SELECT confirmou7 conteúdos/revisões, cadastros/vínculos e Ética20/20 preservados; zero vazios ativos e nenhuma escrita/reaplicação no banco. Relatório36/matriz/checkpoint espelhados; editorial `e2aa1b8`. Fila23[x]/24[~]/7[ ]; nenhum próximo lote iniciado.

## 2026-11-26 — Finanças Públicas05–07 revisadas

- Três seções examinadas, corrigidas, publicadas com CAS e reconciliadas: incidência racional e hipóteses de tributação na05, estabilizadores automáticos/medidas anticíclicas na06 e convenções de sinal, conciliação estoque-fluxo e séries históricas2009 na07. Cinco callouts/um mapa/quatro gráficos/quatro tabelas conferidos;18 visuais finais,6 zoom/overlay,24 checagens de tabela e4 gráficos aprovados;44 testes reutilizados.01–04, vínculos e Ética aceita20/20 preservados. Relatório36/checkpoint/fontes/recibos espelhados; editorial `569acdf`. Avanço editorial7/7 (disciplina mantida[~] até aceite documental consolidado); fila22[x]/25[~]/7[ ]; nenhum próximo lote iniciado.

## 2026-11-26 — diagnóstico de Finanças Públicas05–07

- Recorte de3 seções,5 callouts,1 mapa,4 gráficos e4 tabelas registrado no relatório36; inconsistências tributárias/números da05 e sinais/conceitos históricos da07 documentados;06 com núcleo correto. SELECT confirmou7 conteúdos/revisões e Ética20/20 preservados. Zero escrita/publicação de conteúdo; avanço4/7 mantido. Evidências/checkpoint/fontes espelhados; editorial `c23e6dd`. Sem início da revisão ou próximo lote.

## 2026-11-26 — Finanças Públicas01–04 revisadas

- Quatro seções examinadas;01/02/04 publicadas com CAS e reconciliadas,03 aceita sem edição. Externalidades, governança/Coase e assimetria/concorrência corrigidos; quatro callouts/três mapas atualizados.24 visuais efetivos,18 zoom/overlay,44 testes aprovados.05–07, vínculos e Ética aceita20/20 preservados. Relatório36/checkpoint/fontes/recibos espelhados; editorial `d1f5318`. Avanço4/7; fila22[x]/25[~]/7[ ]; nenhum próximo lote iniciado.

## 2026-11-26 — diagnóstico de Finanças Públicas01–04

- Relatório36/recorte de quatro seções sobre falhas de mercado registrado:6 callouts,3 mapas e1 tabela;05–07 fora do lote. Propostas locais antigas sem publicação comprovada e divergentes do banco atual. Zero escrita no banco; Ética aceita preservada,20 conteúdos/revisões iguais. Achados/fontes/checkpoint espelhados; editorial `8cf2b9a`. Sem início de revisão/publicação ou alteração de aplicação.

## 2026-11-25 — aceite documental de Ética no Serviço Público

- Aceite da fotografia integral:3 tópicos ativos/20 seções,37 callouts/5 mapas; seis lotes e120 visuais válidos consolidados. SELECT confirmou20 conteúdos/revisões, cadastros/vínculos/alias preservados; zero vazios ativos. Nenhuma escrita ou reaplicação no banco. Relatório35/matriz/checkpoint espelhados; editorial `0a27cb2`. Fila22[x]/24[~]/8[ ]; nenhum próximo lote iniciado.

## 2026-11-25 — complemento de cidadania e democracia

- Uma seção/dois callouts publicados com inclusão transacional protegida; dry-run, rollback e negativos de catálogo/ocupação aprovados. Três tópicos/20 seções reconciliados,19 revisões e vínculos/alias anteriores preservados. Seis visuais aprovados;49 testes válidos reutilizados. Relatório35/checkpoint/recibos/fontes espelhados; editorial `b1975a4`. Zero tópicos ativos vazios; aceite documental consolidado não emitido neste lote. Sem alteração de aplicação.

## 2026-11-25 — diagnóstico de cidadania e democracia

- Relatório35: sobreposição parcial de ética/moral; manter cadastro e delimitar complemento futuro de uma seção de cidadania/democracia, sem duplicar conteúdo. Proposta local antiga não aplicada. Zero escrita no banco,19 revisões e alias anterior preservados. Decisão/checkpoint/SELECT espelhados; editorial `92bfe49`. Disciplina parcial.

## 2026-11-25 — conciliação do cadastro Decreto1171

- Origem vazia arquivada com alias para Legislação;15 vínculos de questões transferidos com metadados intactos. Ensaio com rollback e negativo aprovados;3 tópicos ativos/19 revisões e18 hashes/vínculos reconciliados. Nenhum resumo criado/movido/republicado. Relatório35/checkpoint/evidências espelhados; editorial `14f75fa`. Disciplina parcial por um tópico vazio remanescente; sem alteração de aplicação.

## 2026-11-25 — diagnóstico do tópico vazio Decreto1171

- Relatório35: assunto presente em Legislação01/03, complemento02; não criar resumo duplicado. Candidato à conciliação cadastral para Legislação, não aplicada. Zero escrita no banco,19 revisões preservadas. Decisão/checkpoint/SELECT espelhados; editorial `fbdd415`. Disciplina parcial por dois cadastros vazios ativos.

## 2026-11-25 — Ética: revisão de Legislação15–18

- Quatro seções publicadas com CAS e reconciliadas; oito callouts examinados e quatro corrigidos. Jurisprudência atual conferida; dry-run/CAS negativo/24 visuais aprovados,49+6 testes válidos reutilizados. Quinze revisões anteriores preservadas. Relatório35/checkpoint/recibos/fontes espelhados; editorial `087ac70`. Avanço19/19 seções ativas, disciplina parcial por dois tópicos vazios. Sem mudança de aplicação.

## 2026-11-25 — diagnóstico de Ética, Legislação15–18

- Recorte documental de quatro seções e oito callouts;15 seções já revisadas preservadas em leitura. Nenhuma escrita no banco. Relatório35/checkpoint/achados/fontes espelhados; editorial `ab72282`. Progresso permanece15/19.

## 2026-11-25 — Ética: revisão de Legislação10–14

- Cinco seções publicadas com CAS e reconciliadas; sanções e efeitos atualizados por fontes primárias. Nove callouts/três mapas/tabela conferidos;30 visuais,18 zoom/overlay e49 testes aprovados. Dez seções anteriores preservadas; progresso parcial15/19. Relatório35/checkpoint/recibos espelhados; editorial `9879d60`. Sem alteração de aplicação.

## 2026-11-25 — diagnóstico de Ética, Legislação10–14

- Recorte documental de cinco seções, nove callouts e três mapas; dez seções já revisadas preservadas em leitura. Nenhuma escrita no banco. Relatório35/checkpoint/achados/fontes espelhados; editorial `c24f2e1`. Progresso permanece10/19.

## 2026-11-25 — Ética: revisão de Legislação05–09

- Cinco seções examinadas;05/07/09 corrigidas/publicadas com CAS e reconciliadas;06/08 preservadas sem nova revisão. Atualização jurisprudencial em fontes primárias,30 visuais aprovados e49+6 testes válidos reutilizados. Progresso parcial10/19; lotes anteriores preservados. Relatório35/checkpoint/recibos espelhados; editorial `e6a79c7`. Sem alteração de aplicação.

## 2026-11-25 — diagnóstico de Ética, Legislação05–09

- Recorte de cinco seções e nove callouts; relatório35/checkpoint/achados/fontes espelhados. Somente leitura, cinco seções já revisadas preservadas; sem publicação de conteúdo. Progresso permanece5/19. Editorial `20c700b`.

## 2026-11-25 — Ética: revisão de Legislação01–04

- Quatro seções examinadas, três corrigidas/publicadas com CAS e reconciliadas;04 preservada sem nova revisão. Seis callouts/dois mapas conferidos,49 testes e24 visuais aprovados. Teórica preservada; progresso parcial5/19. Relatório35/checkpoint/recibos espelhados; editorial `0b416d4`. Sem alteração de aplicação.

## 2026-11-25 — diagnóstico de Ética, Legislação01–04

- Recorte documental de quatro seções, seis callouts e dois mapas; nenhuma alteração de conteúdo nem escrita no banco. Seção teórica publicada conferida e preservada; progresso permanece1/19. Relatório35 e checkpoint espelhados; editorial `83f7d81`.

## 2026-11-25 — Ética: publicação parcial da seção teórica

- Publicada somente Ética (Aspectos Teóricos), seção01 e três callouts: 15 correções, CAS por revisão com pré-imagem/diário, teste negativo e reconciliação sem divergências. Outras18 revisões preservadas; seis visuais e55 testes aprovados. Disciplina parcial; Macroeconomia preservada. Editorial `6a896fa`, relatório35 e checkpoint espelhados. Sem alteração de aplicação.

## 2026-11-25 — diagnóstico do próximo lote de Resumos

- Registro documental de Ética (Aspectos Teóricos), seção 01 e três callouts (relatório 35; editorial `9866980`). Leitura de catálogo e conteúdo sem escrita; propostas antigas não aplicadas. Macroeconomia preservada. Revisão e publicação de conteúdo continuam pendentes.

# Changelog

## 25/11/2026 — Macroeconomia 16–20 e aceite do acervo delimitado

- Publicadas cinco seções: moeda/base/agregados e multiplicador, criação/destruição de M1, política/instrumentos/balanços, regimes e juros/câmbio, repasse inflacionário, crises e PPC. Oito callouts/três mapas e oito tabelas conferidos. IDs, títulos, ordem, cartões/mnemônicos e quinze revisões anteriores, incluindo 01–15, preservados.
- Somente v2 aplicada com pré-imagem, revisão esperada/bloqueio de tópico, dry-run contratual de 20 seções, rollback e controle negativo na última seção. Reconciliação integral 1/20; 33 cálculos, 30 combinações finais (24 reaproveitadas/6 refeitas), 24 checagens de tabela e 18 interações de mapa aprovados, além de detalhe de fórmulas 16. Reaproveitados 49 testes com código inalterado; aluno dispensado. Sem alteração de aplicação/schema/segurança/corpus PRO Legis.
- Censo dos quatro lotes com hashes/revisões atuais: 20/20 seções, 27 callouts, 14 mapas, um gráfico e 120 combinações finais cumulativas, sem IDs ausentes/duplicados. Matriz explícita e aceite [x] restrito ao acervo/versão, não a edital ou conteúdo futuro. Evidências em `docs/revisoes-resumos/47-macroeconomia-16-20-20261125/`; commit editorial `add17b0` (sem remote). Nenhuma outra frente iniciada.

## 24/11/2026 — Revisão de Macroeconomia 11–15

- Publicadas cinco seções do modelo keynesiano/IS-LM: corrigidos estoques involuntários, premissas, propensões médias, sinais/condições dos multiplicadores, crowding-out e casos-limite. Preenchida tabela Mundell–Fleming com hipóteses e substituído gráfico arbitrário por barras derivadas de equações. Sete callouts/dois mapas, seis tabelas e um gráfico conferidos; preservadas identidades, títulos, ordem, cartões/mnemônicos e demais quinze seções, incluindo 01–10.
- Somente v2 aplicada com pré-imagem, revisão esperada, bloqueio do tópico, dry-run contratual de 20 seções, rollback e controle negativo na última seção. Reconciliação integral 1/20: cinco revisões novas/quinze intactas. 32 cálculos, 30 combinações visuais finais (24 reaproveitadas/6 refeitas), 18 checagens de tabela, 12 interações de mapa e seis gráficos/tooltip aprovados; três controles Mermaid e três de gráfico rejeitados. Reaproveitados 49 testes com código inalterado; conta de aluno dispensada. Sem alteração de aplicação/schema/segurança. Parcial 15/20, restam 16–20. Evidências em `docs/revisoes-resumos/47-macroeconomia-11-15-20261124/`; commit editorial `b8f38df` (repositório sem remote).

## 24/11/2026 — Revisão de Macroeconomia 06–10

- Publicadas cinco seções: índices de preços/inflação, identidades e financiamento, balanço de pagamentos no BPM6, salário real e demanda efetiva. Corrigidas generalizações sobre pleno emprego e narrativa da crise de 1929; seis callouts/quatro mapas e duas tabelas alinhados. Preservados títulos, identidades, ordem, cartões/mnemônicos e demais quinze seções, incluindo 01–05 publicados.
- Pré-imagem, dry-run de 20 seções (contrato), cinco updates atômicos com revisão esperada/bloqueio de tópico, rollback e controle negativo na última seção. Reconciliação integral 1/20, cinco revisões novas/quinze intactas. 30 combinações visuais finais (6 reaproveitadas/24 refeitas), seis checagens de tabela, 24 interações de mapa e 14 cálculos aprovados. Reaproveitados 49 testes com código inalterado; conta de aluno dispensada. Sem alteração de aplicação/schema/segurança. Parcial 10/20, restam 11–20. Evidências em `docs/revisoes-resumos/47-macroeconomia-06-10-20261124/`; commit editorial `4621161` (repositório sem remote).

## 24/11/2026 — Revisão de Macroeconomia 01–05

- Publicadas cinco seções de contas nacionais, poupança e mensuração do PIB: corrigidos salários públicos/investimento, sinais externos, residência e bases de valoração; exemplos fictícios e seis callouts/cinco mapas alinhados. IDs, títulos, ordem, cartões/mnemônicos e demais quinze seções preservados.
- Pré-imagem, dry-run, rollback, bloqueios e revisões esperadas; controle negativo rejeitado. Reconciliação de um tópico/20 seções com cinco revisões novas e quinze intactas. 30 combinações visuais finais (24 reaproveitadas/6 refeitas), nove checagens de tabela, 30 interações de mapa, cálculos e 49 testes aprovados. Conta de aluno dispensada; sem alteração de aplicação/schema. Parcial 5/20, restam 06–20. Evidências em `docs/revisoes-resumos/47-macroeconomia-01-05-20261124/`; commit editorial `8ebc1b4` (repositório sem remote).

## 24/11/2026 — Conciliação cadastral de Redes em Informática

- Arquivado o tópico vazio pelo mecanismo existente e criado alias para Redes canônico. Um vínculo de questão foi transferido, mantendo metadados/data; registro histórico e duas associações disciplinares preservados. Nenhum resumo criado ou republicado.
- Pré-imagem, comparação/bloqueios de concorrência, rollback com validações diferidas e ensaio negativo aprovados. Reconciliação de 14 tópicos ativos/55 seções, todas as 55 revisões e hashes/vínculos de 14 questões preservados. Filtro autenticado manteve proteção; conta de aluno dispensada. Informática encerrada [x] somente na fotografia integral registrada. Evidências em `docs/revisoes-resumos/39-informatica-conciliacao-redes-20261124/`; commit editorial local `5ab7c2a` (sem remote). Sem alteração de aplicação/schema/segurança.

## 24/11/2026 — Diagnóstico do tópico vazio de Redes em Informática

- Confirmado tópico ativo sem seções, inclusive arquivadas, e sem redirecionamento, distinto de Redes de Computadores publicado com oito seções. Decisão: não criar resumo duplicado, preservar IDs e manter apenas pendência de conciliação cadastral com escopo próprio.
- Diagnóstico somente de leitura: comparação 15/55 e todas as 55 revisões preservadas, sem publicação/escrita de conteúdo. Informática parcial por cadastro, não por lacuna editorial inédita demonstrada. Relatório/evidências em `docs/revisoes-resumos/39-informatica-diagnostico-redes-vazio-20261124/`; commit editorial local `8d1e53b` (sem remote). Nenhuma alteração de aplicação ou migration.

## 24/11/2026 — Revisão dos três pacotes de lacuna de Informática

- Publicadas três novas seções: Windows/Linux, Office/LibreOffice e Internet/Navegadores/Pesquisa, com três callouts/mnemônicos/mapas e sete tabelas revisados. Preservadas identidades e metadados atuais dos tópicos.
- Somente v3 aplicada, com zero updates/três inserts, pré-imagem, bloqueio dos tópicos, catálogo esperado, exigência de vazio, unicidade, dry-run, rollback e dois controles negativos. Reconciliação 15/55 com todas as 52 revisões anteriores intactas. Aceite final de 18 combinações (12 reaproveitadas/6 refeitas), 21 checagens de tabela, 18 interações de mapa e 49 testes de conteúdo. Informática parcial: 55/55 seções e 14 tópicos com conteúdo; resta tópico vazio Redes de Computadores e Conectividade fora do lote. Evidências em `docs/revisoes-resumos/39-informatica-lacunas-20261124/`; commit editorial local `cdcf41e` (repositório sem remote). Sem alteração de código da aplicação.

## 24/11/2026 — Revisão de Transformação Digital 01–03

- Publicadas três seções: corrigidos IoT/IP/gateway, Big Data/Vs/MapReduce/Hadoop e IA forte/fraca/consciência. Callout, tabela e mapa alinhados; falsa equação convertida em prosa. Identidades e lotes anteriores preservados.
- Pré-imagem, dry-run, rollback e revisão esperada; reconciliação 15/52 e demais 49 revisões intactas. Dezoito combinações visuais, três checagens de tabela, seis interações de mapa, três controles maliciosos e 49 testes de conteúdo. Cobertura 52/52 existentes, onze tópicos com conteúdo; Informática continua parcial por três pacotes de lacuna pendentes. Evidências em `docs/revisoes-resumos/39-informatica-digital-01-03-20261124/`; commit editorial local `583bce3` (repositório sem remote). Sem alteração de código da aplicação.

## 24/11/2026 — Revisão de Sistemas de Informação 01

- Publicada uma seção: corrigidos ciclo de vida, requisitos/projeto, implementação/implantação e limites dos testes. Oito subtítulos preservados; callout alinhado e mapa completado/compactado.
- Somente v2 aplicada com pré-imagem, dry-run, rollback e revisão esperada; reconciliação 15/52 e demais 51 revisões intactas. Seis combinações visuais finais com zoom/overlay, três controles maliciosos e 49 testes de conteúdo da preparação inicial. Informática parcial: 49/52, dez tópicos integrais; restam 3 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-si-01-20261124/`; commit editorial local `033838c` (repositório sem remote). Sem alteração de código da aplicação.

## 24/11/2026 — Revisão de Teoria Geral de Sistemas 01–03

- Publicadas três seções: corrigidas sinergia, abertura, teleologia, entropia, homeostase/heterostase e realimentação. Três callouts, tabela e mapa de composição alinhados; identidades e lotes anteriores preservados.
- Pré-imagem, dry-run, rollback e publicação por revisão esperada; reconciliação 15/52 e demais 49 revisões intactas. Dezoito combinações visuais, três checagens de tabela, seis interações de mapa, três controles maliciosos e 49 testes de conteúdo. Informática parcial: 48/52, nove tópicos integrais; restam 4 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-tgs-01-03-20261124/`; commit editorial local `4c92819` (repositório sem remote). Sem alteração de código da aplicação.

## 24/11/2026 — Revisão de Computação na Nuvem 01–05

- Publicadas cinco seções: corrigidos conceito, características, modelos de serviço/implantação e responsabilidade compartilhada. Callout/tabela alinhados e mapa compactado para celular. Identidades e lotes anteriores preservados.
- Somente v2 aplicada, com pré-imagem, dry-run, rollback e revisão esperada; reconciliação 15/52 e demais 47 revisões intactas. Aceite visual final de 30 combinações (24 reaproveitadas/6 refeitas), três checagens de tabela, seis interações de mapa e 49 testes de conteúdo. Informática parcial: 45/52, oito tópicos integrais; restam 7 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-nuvem-01-05-20261124/`. Sem alteração de código da aplicação.

## 23/11/2026 — Revisão de Segurança da Informação 01–04

- Publicadas quatro seções: corrigidos princípios, hash, HTTPS/TLS, assinatura e certificado, incluindo classificação histórica e transição ICP-Brasil. Dois callouts alinhados e mapa substituído por fluxo de certificado. Identidades e lotes anteriores preservados.
- Pré-imagem, dry-run, rollback e revisão esperada; reconciliação 15/52 e outras 48 revisões intactas. Vinte e quatro verificações visuais, seis checagens de tabela, seis interações de mapa, três controles maliciosos e 49 testes aprovados. Informática parcial: 40/52, sete tópicos integrais; restam 12 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-seguranca-01-04-20261123/`. Sem alteração de código da aplicação.

## 23/11/2026 — Revisão de Banco de Dados 11–14

- Publicadas quatro seções: corrigidos modelagem dimensional, mineração, BI e OLTP/OLAP, especialmente slice/dice versus pivot. Dois callouts alinhados; identidades e lotes anteriores preservados.
- Pré-imagem, dry-run, rollback e proteção por revisão esperada; reconciliação 15/52 e outras 48 revisões intactas. Vinte e quatro verificações visuais. Banco de Dados fecha 14/14 nos três lotes. Informática parcial: 36/52, seis tópicos integrais; restam 16 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-banco-11-14-20261123/`. Sem alteração de código da aplicação.

## 23/11/2026 — Revisão de Banco de Dados 06–10

- Publicadas cinco seções: corrigidos tupla, relacionamentos, DW/DM, grão, abordagens e ETL/staging. Dois callouts alinhados e mapa ETL reparado; identidades e lotes anteriores preservados.
- Pré-imagem, dry-run, rollback e proteção por revisão esperada; reconciliação 15/52 e outras 47 revisões intactas. Trinta verificações visuais, seis interações de mapa, três controles maliciosos e 49 testes de conteúdo aprovados. Cobertura 32/52; Banco de Dados 10/14. Restam 20 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-banco-06-10-20261123/`. Sem alteração de código da aplicação.

## 23/11/2026 — Revisão de Banco de Dados 01–05

- Publicadas cinco seções: corrigidos ACID, metadados, independência, modelagem, entidade fraca, tabelas, atributos e chaves. Quatro callouts alinhados; ACID e identidades preservados.
- Pré-imagem, dry-run, rollback e proteção por revisão esperada; reconciliação integral 15/52 e outras 47 revisões intactas. Trinta verificações visuais. Cobertura 27/52; Banco de Dados 5/14. Restam 25 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-banco-01-05-20261123/`. Sem alteração de código da aplicação.

## 23/11/2026 — Revisão de Teoria da Informação

- Publicada uma seção com callout revisado e mapa preservado. Corrigidas classificação de dados e generalizações sobre informação/conhecimento/inteligência, sem reaplicar lotes anteriores.
- Pré-imagem, dry-run, rollback e proteção por revisão esperada; reconciliação integral 15/52 e outras 51 revisões intactas. Seis verificações visuais com mapa. Cobertura 22/52, cinco tópicos integrais; restam 30 seções e três lacunas. Evidências em `docs/revisoes-resumos/39-informatica-teoria-informacao-20261123/`. Sem alteração de código da aplicação.

## 23/11/2026 — Revisão de Redes de Computadores 06–08

- Publicadas três seções com proteção por revisão esperada, pré-imagem, dry-run e ensaio reversível. Corrigidos TCP/IP, IPv4/IPv6 e TCP/UDP; preservados RITA e lotes anteriores.
- Reconciliação integral de 15 tópicos/52 seções; 18 verificações visuais. Cobertura editorial 21/52, quatro tópicos integrais; restam 31 seções e três lacunas em dry-run. Evidências em `docs/revisoes-resumos/39-informatica-redes-06-08-20261123/`. Nenhum código da aplicação alterado.

## 2026-11-23 — Informática: Redes de Computadores 01–05

- Cinco seções, três callouts e um mapa corrigidos; tabelas de topologias e OSI recompostas nas seções próprias. Revisados abrangência, comutação, equipamentos e segurança Wi-Fi. Fórmula e mnemônico preservados.
- Pré-imagem, dry-run, rollback e publicação com revisão esperada; reconciliação de 15 tópicos/52 seções sem divergências, demais 47 preservadas. Trinta verificações visuais incluindo nove de rolagem, seis testes de interação do mapa e três controles maliciosos. Informática parcial: 18/52 seções; 34 seções e três lacunas pendentes. Evidências em docs/revisoes-resumos/39-informatica-redes-01-05-20261123; commit editorial local 0819b51.

## 2026-11-23 — Informática: Ameaças Virtuais 06–09

- Quatro seções, três callouts e um mapa corrigidos e publicados: políticas/limites de firewall, proxy, VPN e IDS/IPS. Ameaças Virtuais com 9/9 seções revisadas nos dois lotes; demais tópicos preservados.
- Pré-imagem, dry-run, ensaio com rollback e revisão esperada; reconciliação de 15 tópicos/52 seções, demais 48 intactas. 24 verificações visuais, seis testes de interação do mapa e três controles maliciosos. Informática parcial: 13/52 seções; 39 seções e três lacunas pendentes. Evidências em docs/revisoes-resumos/39-informatica-ameacas-06-09-20261123; commit editorial local 250cf16.

## 2026-11-23 — Informática: Ameaças Virtuais 01–05

- Cinco seções e três callouts revisados e publicados: intranet, taxonomia, vírus/worm/trojan, phishing/pharming, bots, antivírus e antispyware. IDs, títulos e ordem preservados; seções 06–09 e lotes anteriores não reaplicados.
- Pré-imagem, dry-run e ensaio com rollback; publicação com revisão esperada e reconciliação integral de 15 tópicos/52 seções. Trinta verificações visuais e três de rolagem. Cobertura 9/52; 43 seções e três lacunas pendentes. Evidências em docs/revisoes-resumos/39-informatica-ameacas-01-05-20261123; commit editorial local 9ae5de5.

## 2026-11-23 — Informática: Internet e Intranet

- Publicada uma seção com definição de intranet/extranet, distinção Internet/Web, permissões e protocolos; callout, tabela e mapa alinhados. Hardware preservado.
- Dry-run, ensaio com rollback e proteção por revisão; 15 tópicos/52 seções reconciliados, seis combinações visuais com zoom/overlay e três controles maliciosos rejeitados. Cobertura acumulada 4/52 seções em 2/15 tópicos; 48 seções e três lacunas pendentes. Relatório e checkpoint em docs/revisoes-resumos/39-informatica-internet-intranet-20261123; commit editorial local b11f8cf.

## 2026-11-23 — Informática: Hardware

- Publicadas três seções de Hardware com correções de endereçamento, memórias e BIOS/UEFI; pré-imagem, ensaio com rollback e proteção por revisão. Quinze tópicos/52 seções reconciliados; 18 verificações locais nos três temas e duas larguras.
- Disciplina parcial: 49 seções e três pacotes de lacuna pendentes. Relatório e checkpoint em docs/revisoes-resumos/39-informatica-hardware-20261123; commit editorial local d49b109. Sem alteração de aplicação ou schema.

## 2026-11-23 — revisão editorial e revalidação da rotina

- ARM e AFO com aceites individuais: 45/45 e 71/71 refutações reexaminadas; 23 tópicos e 84 seções reconciliados. Pacote constitucional pendente aplicado com controle de concorrência.
- Estatística revisada e publicada no banco: oito seções corrigidas, três adicionadas e quatro tópicos/onze seções reconciliados; 66 verificações locais nos três temas e duas larguras.
- Plano editorial sincronizado: 19 aceites, 24 parciais e 11 disciplinas da Onda 7 restantes. Snapshots e recibos integrais permanecem no repositório editorial local.
- Questões/gamificação: 69 testes aprovados, incluindo PostgreSQL real e isolamento; deploy anterior 4830b5c confirmado ready, tabelas da rotina e destinos LOA conferidos em produção. Sem reaplicação de migration ou ampliação funcional. Limites em docs/GAMIFICACAO_REVALIDACAO_2026-11-23.md.


## Revisão dos resumos — 22/11/2026

O plano das 54 disciplinas registra o aceite de Direito Tributário e Direito Penal, a reconciliação das Ondas 1–4 e a fila da Onda 7.

## Painel de estudos — 22/11/2026

- A descrição da rotina semanal agora explica a sugestão de leitura e acompanha a disponibilidade de Questões e Legis.

## PRO Questões — 22/11/2026

- Ocultado o identificador técnico no cartão e nos filtros. Os links diretos continuam abrindo a questão e a seleção pode ser removida por “Questão do link”.

## Percurso integrado de AFO — 22/11/2026

- A rotina de estudos oferece um percurso opcional entre o resumo da LOA, o art. 165, § 5º, no Legis e uma questão sobre os três orçamentos. O painel verifica a seção ativa, a versão publicada da norma e a questão acessível à conta.

## Atualização de segurança — 22/11/2026

- Atualizados Next.js e sua configuração ESLint para 16.4.6. O npm audit de produção retornou zero vulnerabilidades conhecidas.

## Rotina semanal e revisão de questões — 22/11/2026

- A migration 053 foi aplicada. A API autenticada confirmou que a rotina de Resumos voltou a ter persistência.
- A rotina oferece uma revisão opcional de até cinco questões publicadas com gabarito definitivo. A fila usa somente a última tentativa do aluno, exige que ela seja incorreta e tenha pelo menos 24 horas, e exclui questões ocultadas. A resposta usa o fluxo normal de tentativas de Questões.
- A integração de Legis depende de vínculos editoriais explícitos. A consulta de produção registrou zero vínculos entre tópicos e fragmentos legais.

## Prática e revisão em PRO Questões — 22/11/2026

- Adicionados atalhos para questões não respondidas, caderno de erros e marcadas. Os filtros aplicados podem ser removidos individualmente, respeitando dependências entre disciplina, tópico e subtópico.
- Adicionada cópia do link direto da questão, sem carregar filtros do caderno.
- Corrigida a migration 051 para usar a tentativa mais recente no caderno de erros e unificar capitalizações da banca CEBRASPE. O SQL de reversão fica fora da sequência de migrations.

## Histórico do navegador em Questões — 21/11/2026

- Voltar e Avançar restauram os filtros, o modo de visualização e a posição da lista durante a sessão da página.

## Plano de orquestração da revisão editorial — 17/11/2026

- atualizado `docs/PLANO_REVISAO_DISCIPLINAS.md` para versão 2, orientada a agentes IA, com todas as 54 disciplinas e progresso individualizado;
- registrados evidências e limites da iteração 014, tarefas de retomada, coordenação, critérios de aceite e passagem de contexto; sem nova aplicação de conteúdo ou alteração de banco.

## Plano de revisão das disciplinas — 17/11/2026

- consolidado em `docs/PLANO_REVISAO_DISCIPLINAS.md` o plano de revisão dos resumos: 54 disciplinas, ARM e AFO com revisão parcial, 52 não iniciadas e Administração Geral como próxima nova disciplina;
- registrados estado de publicação de AFO, pendências de encerramento, critérios de cobertura e prompt da próxima iteração de ARM, sem alteração de conteúdo ou banco.

## Publicação das correções de AFO — 17/11/2026

- registradas em `docs/PUBLICACAO_AFO_2026-11-17.md` a aplicação autorizada ao banco de produção e a reconciliação de 48 seções, com cinco seções corrigidas e 100 flashcards preservados;
- confirmada a correspondência entre o projeto Supabase usado pelo site público e o banco conferido; revisão editorial global permanece parcial, com smoke visual autenticado pendente.

## Integração da gamificação na main — 15/11/2026

- integradas seletivamente rotina semanal e sessões curtas sobre a main atual, preservando Questões, Planner, autenticação e dependências de produção;
- conciliados os testes de acesso da main com as negativas da rotina; integração aprovada em lint, tipagem, suíte completa e build;
- migration remota e validação visual autenticada permanecem pendentes; o envio de código não ativa a persistência da rotina.

## Não publicado — MVP de rotina semanal e sessões curtas de estudo (Fases 1 e 2)

- executado e registrado o diagnóstico da Fase 0 em `docs/GAMIFICACAO_DIAGNOSTICO.md` e reconciliada a numeração da migration para `053_create_study_routine_gamification.sql` (após constatação de `052_create_launch_interests.sql` na `origin/main`), mantendo o escopo restrito a Resumos ativos no MVP;
- implementados domínio puro, calendário IANA com semana de segunda a domingo e primeira semana parcial (`src/lib/gamification/{config,calendar,session}.{mjs,d.mts}`), preservação de agendamentos `pending_*` em atualizações parciais (`hideGamification`, orçamento/disciplina), ocultação pré-onboarding sem ativação indevida de plano e correção da janela de transição para fusos a oeste na segunda-feira (preservando a semana anterior enquanto o novo fuso ainda está no domingo, sem congelar meta antiga nem reescrever histórico);
- implementados tipos de banco (`src/types/database.ts`), migration `supabase/migrations/053_create_study_routine_gamification.sql` (não aplicada remotamente) com revogação de DML direto para `authenticated`/`anon`, `SELECT` via RLS, triggers de invariantes/imutabilidade, `CONSTRAINT TRIGGER` deferida contra sessões vazias e 6 RPCs transacionais `SECURITY DEFINER`, além do repositório ESM `src/lib/gamification/repository.{mjs,d.mts}` e atualização de `scripts/test-rls-two-users.mjs`;
- implementados adaptador servidor (`src/lib/gamification/server.ts`), rota autenticada `/api/study-routine`, componentes `TodayStudyCard` (com sincronização sem `useEffect` de rascunho/snapshot e prévia dinâmica por orçamento de `5`/`15`/`30` min via `optionsByBudget`) e `StudySessionBar` (com estado `Sessão pausada` e retomada direta pela barra), extensão aditiva em `src/hooks/use-section-progress.ts`, integrações em `/dashboard`, `/[topicId]` e `/dashboard/configuracoes` (com isolamento completo em memória quando `STUDY_ROUTINE_DEV_FALLBACK=1` está ativo, sem `upsert` em `user_progress`, aviso discreto de demonstração local via `demoFallbackActive` em UI/API/Configurações e avanço de recomendação alimentado pelo progresso em memória), documentação corrigida em `docs/GAMIFICACAO_IMPLEMENTACAO.md` diferenciando fallback em memória, PostgreSQL isolado e Supabase/PostgREST, fixtures SQL versionadas de `026` e `052` com verificação SHA-256 (`tests/fixtures/migrations/026_create_study_planner.sql` e `052_create_launch_interests.sql`) sem dependência de `origin/main` ou `.git`, rollback SQL (`REVOKE EXECUTE` com 5 `TEXT` em `replace_study_routine_session_activity`) e restauração (`GRANT EXECUTE`) testados em PostgreSQL isolado, dependências de desenvolvimento versionadas (`@electric-sql/pglite` e `pg` em `package.json`/`package-lock.json`) e suíte `npm run test:gamification` (34/34 testes aprovados no repositório e em cópia limpa sem `.git`, incluindo coexistência da migration `053` com fixtures `026` e `052`, isolamento do fallback e rollback/restauração SQL em PostgreSQL).

## Não publicado — plano de gamificação para o Antigravity

- documentados MVP de sessões curtas e metas semanais flexíveis, regras de calendário e conclusão, arquitetura, segurança, fases, critérios de aceite e testes;
- mantidas implementação, migrations remotas e publicação fora desta entrega documental.

## Amostra pública e clareza do lançamento (14/11/2026)

- Amostra gratuita de Constitucional com fonte oficial, leitura e questão autoral C/E interativa, sem login ou gravação de dados. Conferência automatizada identificada, sem atribuir revisão humana.
- Landing esclarece público, disciplinas presentes, limites de cobertura, recursos previstos, recorrência e ausência de data de abertura definida.
- Títulos institucionais usam PRO Concursos; amostra incluída no sitemap e nas rotas públicas explícitas, preservando a proteção dos tópicos privados.


## Lista de interesse e oferta de lançamento (09/11/2026)

- A página inicial recebe cadastros para o aviso de lançamento com e-mail e aceite explícito do termo. O Supabase guarda a data e a versão do consentimento em uma tabela privada, com um registro por endereço.
- O preço de lançamento é de R$ 19,90 por mês na página inicial, nos termos de uso e na assinatura. O checkout aplica a oferta no Mercado Pago e confere o plano do PayPal antes de criar a assinatura.
- O procedimento de exportação, revogação e encerramento está em [Lista de lançamento](docs/LISTA_LANCAMENTO.md).
- O teste de integração do TJSP informa quando o PDF local está ausente. Em ambientes com Python e PyMuPDF, é possível indicar o arquivo com `TJSP_EXAM_PDF`.
- A listagem comum de Questões é compatível com a RPC em produção enquanto os filtros de revisão aguardam a migration 051.

## Questões — Correção Integral dos Achados Funcionais e Editoriais F01–F09 da Auditoria (31/10/2026)

- **F01 & F02 & F09 — Integridade de Conteúdo, Textos-base e Segmentação**:
  - `tjsp_builder.py`: Implementada extração ordenada em duas colunas (`get_ordered_text`) que recuperou integralmente os 5 blocos de textos-base compartilhados de Língua Portuguesa (Q01–Q05, Q06–Q10, Q11–Q17, Q19–Q22, Q23–Q24) e associou-os a seus enunciados.
  - Questão 06 (Português): Recuperado o texto editorial "Perto do apagão" com as lacunas devidamente preservadas com `______`, sanando o bloqueio de resolução (F01).
  - Questão 83 (Excel): Inserida no enunciado a tabela Markdown completa da planilha, permitindo a resolução autônoma da fórmula `=CONCATENAR(B2;"-";C2)` (F01).
  - Questão 22 (Português): Delimitação rigorosa da alternativa E, eliminando a contaminação do texto de apoio das questões 23 e 24 (F02).
  - Normalização de PDF: Eliminadas translineações com hífens quebrados em fim de linha (`clean_pdf_text`) e suprimidos resíduos de paginação nas opções (F09).
  - `statement-sections.mjs`: Refatorado o parser de seções do enunciado para não fragmentar questões de múltipla escolha com comando introdutório + afirmativas com "PORQUE" + comando de resposta, eliminando blocos espúrios de texto-base e títulos duplicados (F09).
- **F03 & F06 — Taxonomia e Unificação de Bancas**:
  - `tjsp_builder.py`: Corrigido o mapa taxonômico das 100 questões do caderno Versão 2 conforme o edital oficial: Informática devidamente mapeada nas questões 77 a 90 (eliminando o erro que classificou Windows em Geometria e Excel/Word em Raciocínio Lógico) e tópicos de Direito Constitucional e Administrativo ajustados aos conceitos canônicos (F03).
  - Migration 046 (`046_audit_corrections_and_filters.sql`): Normalização de aliases de bancas nas consultas e no catálogo de filtros (`VUNESP`/`Vunesp` -> `Vunesp`, `CEBRASPE`/`Cespe` -> `Cebraspe`, `Fundação Carlos Chagas`/`FCC` -> `FCC`), reunindo acervos fragmentados sem perda de procedência (F06).
- **F04 & F05 — Gabaritos Oficiais Definitivos e Comentários Didáticos**:
  - Confrontação oficial com o Gabarito Definitivo pós-recursos da Fundação Vunesp (Versão 2): comprovada a anulação oficial de 4 questões (30, 78, 87 e 97), que receberam status editorial `anulada` e destinação `held` no manifesto, enquanto as outras 96 questões tiveram seus gabaritos confirmados como definitivos (F05).
  - Remoção dos rótulos de metadado provisório `[Gabarito preliminar divulgado]` de dentro dos enunciados e textos-base.
  - Elaborados comentários didáticos específicos, fundamentados e demonstrativos para as questões auditadas (Q06 regência/lacunas, Q14 sentido figurado, Q22 regras de plural e sobrecomum, Q47 direitos sociais, Q48 naturalização, Q50 readaptação de servidor art. 37 § 13 CF, Q80 atributos de pastas Windows 10, Q83 CONCATENAR no Excel, Q85 menu de contexto de planilha) (F04).
- **F07 & F08 — Continuidade de Estudo, Filtros e Acesso a Erros/Marcadas**:
  - `page.tsx`: Integração de leitura assíncrona de `searchParams: Promise<{ ... }>` no Server Component (Next.js 16), validando e repassando filtros iniciais, modo e cursor.
  - `questions-client.tsx`: Sincronização em tempo real do estado de busca com a URL via `history.replaceState`, garantindo preservação de contexto ao recarregar a página (F07).
  - Migration 046 & `questions-client.tsx`: Implementado o parâmetro `p_review_filter` em `list_questions_filtered` (`'all'`, `'errors'`, `'marked'`, `'answered'`, `'unanswered'`) com total isolamento por `auth.uid()`.
  - Tornado o cartão "Caderno de erros" clicável e acionável com teclado/mouse, e adicionado seletor de "Modo de estudo" no formulário de filtros com tratamento de estados vazios explicativos (F08).
- **Verificações e Testes**:
  - Testes de regressão criados e aprovados: `tests/question-statement-sections.test.mjs`, `tests/question-filters.test.mjs` e `tests/tjsp-builder.test.mjs`.
  - Build de produção do Next.js 16 aprovado com 39 rotas geradas. Lint e typecheck (`tsc --noEmit`) com 0 erros.
  - Lotes auditados, manifestos e recibo gerados em `docs/questoes-workflow/` com dry-run seguro comprovado.


## Questões — reparo da consulta ausente em produção (01/11/2026)

- Confirmado erro autenticado `PGRST202`: `list_questions_filtered_v2` inexistente, embora o histórico remoto marcasse versões até 049. As versões remotas 046/047 tinham nomes diferentes dos arquivos locais; histórico preservado, sem reexecução de migrações de conteúdo.
- Aplicada a migration `050_restore_question_practice_rpc.sql`: restaura uma única assinatura com dez parâmetros opcionais, compatível com clientes de nove argumentos e com filtro de subtópico, mantendo autorização, separação por usuário, allowlist de status, ordenação das opções e links somente para resumos existentes. Não modifica questões, alternativas, gabaritos, tentativas ou preferências.
- Consulta inicial server-side passa explicitamente `p_subtopic_id: null`; regressão de interface e teste PostgreSQL ampliados para RPC ausente, atualização da 046, reexecução, subtópicos e clientes anteriores.
- Verificação remota: dry-run sem pendências após aplicação; lint do banco sem erros; uma RPC com dez argumentos e execução negada a anon. Mantidas contagens de 1.806 questões, 5.507 alternativas, sete tentativas e três preferências.
- Smoke autenticado real: carregamento, ID externo/UUID, filtros em cascata, limpar, uma/cinco questões, próxima/anterior e revelar/fechar sem seleção de alternativa. Verificados temas e ausência de overflow em desktop e celular de 390 px; tema original sépia restaurado. Acesso anônimo redireciona a login.
- Validação local: 249 testes Node aprovados, quatro integrações preexistentes ignoradas por credenciais ausentes no runner; 13 verificações PostgreSQL isoladas aprovadas; lint sem erros (12 avisos existentes), build Webpack com TypeScript aprovado e auditoria de dependências sem vulnerabilidades.
- A correção do cadastro/conteúdo continua separada: itens TJSP 082/083/084/086 ainda exibem classificação ou resíduos de transcrição a revisar com as fontes no fluxo do Antigravity.

## Questões — modelo hierárquico de subtópicos, caminho taxonômico e censo expandido (31/10/2026)

- **Hierarquia e Banco de Dados (Migrations 047, 048 e 049)**:
  - **Migration 047 (`047_create_question_subtopics_and_hierarchy.sql`)**: Criadas as tabelas `public.subtopics` e `public.question_subtopic_relations` com integridade referencial por chaves e índice único para 1 subtópico primário por questão. Políticas RLS ativas com `private.has_active_content_access()`. Atualizadas as RPCs `list_questions_filtered_v2` (com suporte a `p_subtopic_id` e retorno de subtópicos agregados) e `list_question_filters` (com agregação de subtópicos por disciplina/tópico).
  - **Migration 048 (`048_reclassify_priority_questions_and_subtopics.sql`)**: 46 subtópicos cadastrados e 61 questões prioritárias reclassificadas atomicamente (TJSP 77–80 de Windows 10 em Informática / Sistemas Operacionais; TJSP 65 em Atualidades; TJSP 85 em Informática; BB 31, 32, 35 em Conhecimentos Bancários; BB 46 em Estatística Descritiva; 10 da PF de Estatística distribuídas entre Probabilidade e Inferência; 10 FCC de Direito Civil em Pessoas Naturais/Jurídicas/Contratos; Tributário e Contabilidade).
  - **Migration 049 (`049_reclassify_census_expanded.sql`)**: 38 novos subtópicos cadastrados e **Censo Expandido** de 105 questões concluído com assertiva de reconciliação atômica (`v_fixed = 105`):
    - Contabilidade Pública (26 itens): DCASP, Balanço Financeiro, PCASP, SIAFI, Restos a Pagar, MCASP.
    - Matemática Financeira (18 itens): Juros simples e compostos, SAC, Tabela Price, taxas equivalentes/nominais e análise de investimentos (VPL/TIR/Payback).
    - Matemática (61 itens): Aritmética e Álgebra, Porcentagem e Proporcionalidade, Geometria Plana e Espacial.
  - Zera pendências taxonômicas nas disciplinas auditadas: 146/146 questões com subtópicos canônicos ativos e navegáveis.
- **Interface e Navegação do Aluno**:
  - Implementado caminho taxonômico canônico `{disciplina} › {tópico} › {subtópico}` no cabeçalho de `QuestionCard` antes do texto-base/enunciado, em contraste nos três temas (Claro, Escuro e Sépia) e responsivo para mobile e desktop.
  - Assuntos relacionados/secundários exibidos separadamente no rodapé.
  - Implementado filtro em cascata reativo por Subtópico em `questions-client.tsx` (resetando dependentemente quando disciplina ou tópico são alterados).
- **Saneamento dos Geradores / Builders**:
  - `scripts/questions-workflow/tjsp_builder.py`: mapa taxonômico corrigido para refletir divisões de Atualidades, Informática e Raciocínio Lógico (questões 59–98).
  - `scripts/questions-workflow/bb_builder.py`: mapa taxonômico corrigido para separar Matemática Financeira de Conhecimentos Bancários (questões 26–35) e Estatística de Informática (questão 46).
  - `scripts/prepare-pdf-questions.py`: remoção dos atalhos genéricos em `FIXED_TOPICS` para Estatística e Matemática Financeira e inclusão de regras específicas em `TOPIC_PATTERNS`.
- **Scripts de Rollback e Segurança**:
  - Criados `scripts/questions-workflow/rollback_047.sql`, `rollback_048.sql` e `rollback_049.sql` para reversão controlada e delimitada.
- **Validação e Testes**:
  - 30/30 testes em `test:questions` aprovados.
  - 5/5 testes em `test:questions-import` aprovados.
  - ESLint sem erros nos componentes modificados.

## Questões — leitura, identificação e metadados no cabeçalho (31/10/2026)

- Retirados os rótulos Enunciado/Texto-base e os painéis artificiais; textos de apoio e fontes legítimos permanecem na leitura. Parágrafos e alternativas passam a ocupar a largura disponível apenas em Questões, com alternativas em 16 px.
- ID externo permanente no canto superior esquerdo; posição na lista independente. Cabeçalho com banca/ano, órgão/cargo, tópico e assunto específico sem inventar uma hierarquia de subtópicos. Ações empilhadas no mobile preservam a largura dos metadados.
- Número/aviso preliminar no início do texto são movidos visualmente ao cabeçalho por regra conservadora, preservando conteúdo persistido e hashes. Aviso na fonte e status atual informado pelo cadastro são identificados separadamente.
- Migration `046_question_identifier_filter.sql`: nova RPC `list_questions_filtered_v2`, com correspondência exata por `external_id` ou UUID, filtros cumulativos e status de gabarito por allowlist. Preservadas a RPC anterior, autorização, paginação e separação de dados pessoais. Nenhuma alteração de tabela ou contrato de importação.
- Entregues [registro técnico](docs/questoes-workflow/APRESENTACAO_ID_2026-10-31.md) e [prompt completo para Antigravity](docs/questoes-workflow/PROMPT_SANEAMENTO_ENUNCIADOS_CABECALHO_2026-10-31.md), incluindo revisão de classificação, rodapés, hifenização e status de gabarito em todo o acervo, com evidência por ID e aplicação reversível.
- Validação: 248 testes Node aprovados, quatro testes remotos preexistentes ignorados por falta de credenciais no runner; 11 verificações em PostgreSQL isolado com sessão/entitlement simulados; 11 testes Playwright, com temas claro/escuro/sépia, larguras 320/390/1440, largura efetiva dos parágrafos, filtro e revelação reversível. Lint sem erros (12 avisos preexistentes), typecheck e build Webpack aprovados; `npm audit --omit=dev` sem vulnerabilidades.
- Entrega em branch de trabalho. Migration não aplicada ao Supabase, alterações não implantadas e questões de produção não modificadas. Banco deve receber a migration antes do novo cliente. Smoke autenticado e aplicação editorial do prompt permanecem pendentes.
## Questões — saneamento de pendências técnicas e controle editorial transacional (31/10/2026)

- **Proteção Transacional e Reversão Segura (Migration 045)**:
  - Implementada a função PostgreSQL `apply_atomic_explanation_patches(p_payload JSONB)` com bloqueio server-side (`FOR UPDATE`) e conferência atômica simultânea de pré-condições de hash SHA-256 da explicação e do enunciado, eliminando vulnerabilidades de race condition decorrentes de SELECT seguido de UPDATE.
  - Implementada a função PostgreSQL `rollback_atomic_explanation_patches(p_payload JSONB)` estritamente condicionada à igualdade entre o hash atual e a versão aplicada (`applied_sha256`), abortando caso haja alterações posteriores legítimas para prevenir sobrescrita destrutiva.
  - Refatorados `apply_explanation_patches.mjs` e `rollback_explanations.mjs` para invocar os RPCs transacionais canônicos.
  - Criada e aprovada a suite de integração `tests/atomic-explanation-patch.test.mjs`.
- **Controle Editorial Semântico e Parser Aritmético Determinístico**:
  - Incorporados os contraexemplos do Parecer Técnico como regressões obrigatórias em `tests/explanation-quality.test.mjs`:
    - Contraexemplo (a) `2 + 2 = 0` rejeitado por erro aritmético no parser determinístico.
    - Contraexemplo (b) `900 + 900 = 1800` rejeitado por ausência de relacionamento dos operandos com os dados e hipóteses do enunciado.
  - Desenvolvido `ArithmeticParser` determinístico (sem `eval`/`Function`), com suporte a zero, negativos, decimais e milhares no padrão brasileiro, porcentagens, operadores aritméticos, precedência e parênteses.
  - Validação em 3 camadas: integridade de operações, correspondência aos dados do enunciado e aderência à alternativa gabaritada.
- **Reconciliação e Auditoria Individual da População**:
  - Snapshot paginado recente do banco de dados auditado: 1.806 questões totais (1.771 publicadas, 35 arquivadas, 0 drafts).
  - Censo individual exaustivo das 192 questões da população quantitativa gerado em `docs/questoes-workflow/censo_individual_populacao_quantitativa_20261031.json` (157 mantidas, 35 a corrigir, 0 bloqueadas).
  - Builders `bb_builder.py` e `conab_builder.py` sincronizados e testados com saída em `scratch/candidates/`, com 100% de aprovação no gate de qualidade semântica.
- **Relatório e Errata**:
  - Adicionada errata formal ao relatório `RELATORIO_EXECUCAO_MEMORIAS_CALCULO_2026-10-31.md`, corrigindo contagens anteriores e delimitando honestamente os controles auditados.


## Documentação — retomada após parecer e regras do Antigravity (31/10/2026)

- entregue prompt para sanar lacunas de verificação semântica, concorrência, atomicidade, rollback, cobertura e comprovação visual;
- preparadas regras globais para critérios de aceite, evidências, revisão independente, execução retomável e relato honesto de pendências;
- entrega documental: não executadas novas correções, chamadas ao Vertex, mudanças de banco ou configuração da conta do Antigravity.

## Documentação — memória de cálculo para iniciantes (31/10/2026)

- analisadas 13 amostras de comentários de exatas a partir de consulta editorial de leitura, com identificação da questão BB 28 compatível com o rótulo “Questão 3” e recálculo independente de exemplos;
- documentados comentários genéricos, fundamentações incompatíveis e casos com memória apenas em imagem; o diagnóstico não altera gabaritos nem dados do banco;
- entregue prompt de auditoria/correção para Antigravity e reforçada nos prompts de autoria/revisão a obrigatoriedade de memória textual com dados, conversões, fórmula, substituição, contas e interpretação para leigos;
- validação documental e aritmética; atualização dos comentários, correção dos geradores e smoke autenticado permanecem tarefas de execução do prompt.

## Landing — aviso de lançamento (31/10/2026)

- Adicionada faixa diagonal fixa com “EM BREVE” e “Site ainda não disponível”, com altura de 30% da área visível e tipografia responsiva.
- O aviso acompanha a rolagem apenas na landing, usa os tokens de cor existentes e preserva os links, a autenticação e o conteúdo da página.
- Validação: lint sem erros (sete avisos preexistentes), build Webpack com TypeScript, 226 testes de release e revisão visual em desktop/mobile (320 e 390 px), temas claro/escuro/sépia e navegação por âncora, sem overflow horizontal.

## Aplicado no banco — Importação oficial da Campanha 30/10/2026 (31/10/2026)

- **Importação atômica oficial e verificação pós-gravação** concluídas para 457 questões em 49 lotes através do `scripts/questions-admin.mjs import --apply` e `verify`:
  - **Banco do Brasil (2021 - Agente Comercial / Cesgranrio Prova A)**: 70 questões importadas com ressalva editorial explícita no título e metadados (`[Gabarito sem status definitivo comprovado]`);
  - **TJ/SP (2021 - Escrevente Técnico / Vunesp Versão 2)**: 100 questões importadas com ressalva editorial explícita no título e metadados (`[Gabarito preliminar divulgado]`), com identificação unívoca do caderno Versão 2;
  - **STM (2011 - Analista Judiciário - Adm / CESPE)**: 112 questões C/E importadas (8 anuladas oficialmente: Q15, Q16, Q29, Q30, Q35, Q74, Q75, Q116);
  - **PM/SP (2024 - Soldado 2ª Classe / FGV Prova Tipo 1)**: 59 questões importadas com gabarito definitivo oficial (Q19 anulada oficialmente; Q53 retificada de alternativa E para D);
  - **CONAB (2014 - Assistente Adm / IADES)**: 48 questões importadas com gabarito definitivo oficial (2 anuladas oficialmente: Q9 e Q13);
  - **ICMBio (2014 - Analista Adm Específicos / CESPE)**: 68 questões C/E importadas (2 anuladas oficialmente: Q77 e Q116);
  - **ICMBio (2014 - Básicos Superior)**: 50 questões catalogadas e retidas como duplicatas comprovadas do acervo (`pdf:conheci_basicos_superior:001` a `050`).
- **Reconciliação aritmética completa de 520 itens**:
  $\text{Total (520)} = \text{Prontas Importadas (457)} + \text{Anuladas Oficiais (13)} + \text{Duplicatas Comprovadas (50)} + \text{Excluídas (0)}$
- **Base de Dados e Backup Verificável**:
  - Backup pré-importação gerado: `C:\PRO\backups\pro-resumos\pro-resumos-2026-10-31T02-34-32-648Z.probackup` (SHA-256: `21fb27682244a5ba5f495bf4279f05328332db54c1a0193d0a43dd01732d63e7`);
  - Volume de questões ativas no banco: evoluiu de 1.349 para 1.806 questões (aumento líquido exato de 457 questões publicadas);
  - Integridade 100% validada para opções, chaves de resposta, explicações didáticas e vínculos relacionais com tópicos e disciplinas.
- **Taxonomia Canônica Aplicada**:
  - Criadas e ativadas as disciplinas `direito-penal-militar` e `direito-processual-penal-militar` e 23 novos tópicos canônicos via `supabase/migrations/042_separate_quantitative_disciplines_and_add_taxonomy.sql`.
- **Validação de Testes**:
  - 31 testes Node (`tests/questions-workflow.test.mjs`, `tests/questions-import.test.mjs`, `tests/question-statement-sections.test.mjs`) aprovados;
  - 5 testes Python (`test_questions_workflow.py`) aprovados;
  - 49/49 lotes validados no `gate.mjs` e 49/49 recibos de importação com status `SUCCESS`.

## Aplicado no banco — separação das disciplinas quantitativas (30/10/2026)

- executada a separação definitiva da disciplina agrupada `raciocinio-logico-matematica-estatistica-e-matematica-financeira` em quatro disciplinas canônicas independentes no banco e no catálogo:
  - Matemática (`matematica`): 39 questões publicadas;
  - Raciocínio Lógico (`raciocinio-logico`): 20 questões publicadas;
  - Estatística (`estatistica`): 10 questões publicadas;
  - Matemática Financeira (`matematica-financeira`): 13 questões publicadas;
- aplicada a migration `042_separate_quantitative_disciplines.sql` via Supabase CLI com verificação de pré-condições, compatibilidade relacional nos tópicos e arquivamento seguro da disciplina agrupada legada;
- preservados integralmente: UUIDs e external_ids das 82 questões, 269 alternativas e suas chaves, 82 gabaritos, comentários editoriais, tentativas e preferências de usuários, e hashes de integridade (`source_content_hash`);
- gerado backup verificável pré-migração com SHA-256 `0be2c7b2d3d4fe61f29849230cf6ac73f8668bedb884e2bd410a132a5957eeb8`;
- corrigido o gerador `scripts/prepare-pdf-questions.py` eliminando o mapeamento composto para subjects quantitativos e atualizado `tests/test_prepare_pdf_questions.py` com testes anti-regressão dedicados;
- validados testes de unidade (Python 9/9 aprovados, Node 31/31 aprovados, TypeScript check 0 erros) e verificadas as consultas de filtros e listagem no banco.

## Pipeline — diagnóstico e fluxo auditável de questões (30/10/2026)

- confrontados o catálogo de produção, os estágios anteriores e 14 PDFs novos; documentados o agrupamento indevido de 82 questões quantitativas, uma prova duplicada e a ausência de vínculos tópico–fragmento legal;
- adicionados inventário imutável, snapshot editorial paginado, comparação por ID, executor Vertex/ADC com checkpoint e gate de evidências compatível com `pro-questions/v1`, sem novas dependências do site;
- entregue prompt de entrada para Antigravity e seis funções de agentes, com campos padronizados, propostas de taxonomia e roteiro de integração dos três módulos;
- localizado o definitivo oficial PM/SP com anulação do item 19 e alteração do item 53 no tipo 1, preservando os arquivos originais; nenhuma migration ou importação executada;
- registrados limites de atomicidade por prova, revisão semântica, saldo de créditos e governança editorial; a entrega é um kit operacional, não um serviço autônomo publicado.

## Interface — resposta recolhível no PRO Questões (27/10/2026)

- o painel aberto por **Ver resposta** agora pode ser fechado, permitindo selecionar e responder a questão depois;
- a consulta do gabarito mostra a letra correta no painel, sem marcar alternativas como resolvidas nem exibir a mensagem anterior de resposta não registrada.

## Interface — modos de leitura no PRO Questões (27/10/2026)

- cabeçalho compacto e filtros recolhíveis no celular aproximam as questões do topo;
- textos-base longos podem ser recolhidos sem ocultar título ou fonte;
- alternância entre uma questão com transição de carrossel e cinco questões resolvíveis por página, com posição no conjunto filtrado e navegação anterior/próxima.

## Interface — gabarito sob demanda no PRO Questões (27/10/2026)

- adicionado **Ver resposta** antes do envio; a ação mostra alternativa correta e comentário sem criar tentativa ou alterar estatísticas;
- a RPC autenticada lê somente questões e comentários publicados após validar acesso ao conteúdo; o rodapé acomoda quatro ações em duas colunas no celular.

## Interface — seções de leitura no PRO Questões (27/10/2026)

- o enunciado passou a exibir separadamente título do texto, texto-base, fonte, comando e assertiva quando identificáveis no Markdown, sem alterar questões importadas;
- a regra editorial descreve cabeçalhos opcionais para estruturar novas questões no contrato vigente.

## Documentação — regra para novas questões (26/10/2026)

- definida a ficha editorial mestre com evidências, comentários, pendências e histórico de gabarito, separada do lote publicável `pro-questions/v1`;
- documentados o esquema relacional vigente, o formato JSON, os gates de aprovação, o tratamento de anulação/alteração e a verificação nos filtros do site.

## Aplicado no banco — fechamento de 13 questões retidas (25/10/2026)

- conferidos gabaritos e comentários de 13 questões técnicas contra fontes oficiais, criadas as disciplinas Engenharia Florestal e Enfermagem e nove tópicos específicos;
- publicadas as 13 pela migration 040, com total de 1.314 publicadas e 35 ainda arquivadas; os novos tópicos participam dos filtros sem apontar para resumos vazios;
- confirmadas em produção as duas imagens 079/054, já existentes e acessíveis; corrigido o registro anterior que as tratava como pendentes;
- identificados erros materiais nos comentários ambientais 088, 089 e 112, mantidos arquivados.

## Revisão editorial — 48 questões retidas (25/10/2026)

- Registrada análise individual dos 48 itens arquivados pela migration 039, com classificação proposta e bloqueio concreto para republicação;
- identificadas três questões amparadas em decretos revogados, 19 de Enfermagem dependentes de revisão clínica e duas com imagem relativa no comentário;
- preservados o estado arquivado, os gabaritos, os comentários, as imagens de origem e o histórico no banco até conclusão das verificações editoriais.

## Publicado — biblioteca sem tópicos vazios (25/10/2026)

- a biblioteca de resumos exibe apenas tópicos com seções ativas; os tópicos criados para classificar questões permanecem ativos no banco.

## Publicado — atualização de dependências de segurança (25/10/2026)

- atualizados Next.js 16.4.3, DOMPurify 3.4.17 e Zod 4.6.7;
- unificado KaTeX 0.18.10 também nas dependências transitivas de Mermaid e Markdown matemático, sem atualização de versão principal do Mermaid;
- `npm audit --omit=dev` passou sem vulnerabilidades conhecidas.

## Aplicado no banco — revisão editorial das questões (25/10/2026)

- auditadas 1.349 questões publicadas e registradas decisões por ID para 47 correções taxonômicas e 48 retenções editoriais sem perda de histórico;
- conciliado o histórico remoto das migrations 037/038, com criação dos 67 tópicos que faltavam na 037;

## Publicado — busca e filtros do PRO Questões (25/10/2026)

- acrescentados filtros por tópico, banca e ano a partir do acervo publicado, com contagem de resultados e busca por enunciado, assunto, órgão, cargo e referência;
- corrigida a aplicação dos filtros durante a navegação e protegida a interface contra respostas de busca fora de ordem;
- ajustada a renderização de fórmulas e imagens internas nas questões, mantendo a leitura de respostas e preferências.

## Não publicado — plano de prontidão das questões PDF

- definido plano de saneamento por ID para gabaritos, comentários, taxonomia, migration 037, imagens e lotes finais, separado da importação em produção;
- identificadas contradições no registro mestre: 1.059 candidatas sem tópico nele, 1.031 com categoria de retenção e 272 payloads sem status definitivo; nenhuma questão ou migration foi aplicada.

## Não publicado — plano de importação integral do acervo PDF

- auditado o handoff de 1.187 candidatas em 227 lotes e criado plano de gates para gabarito, revisão editorial, taxonomia, mídia, deploy e importação progressiva;
- identificadas 272 candidatas sem status definitivo, divergências de contagem no relatório e conflitos da migration 037 com dois tópicos existentes; nenhuma migration ou questão foi aplicada nesta etapa.

## Não publicado — execução do saneamento das questões de PDF pendentes

- executado o saneamento dos 1.251 itens pendentes com congelamento do inventário e criação de registro individual rastreável de decisões para 100% dos IDs;
- conciliados 437 gabaritos da Frente A com documentos oficiais definitivos (434 confirmados e 3 alterados com retenção para revisão de explicação);
- reexecutada a triagem taxonômica pós-conciliação, identificando 80 candidatas aptas (22 lotes candidatos, 15 imagens de cálculo otimizadas, validação Zod 100% aprovada e zero colisões com o catálogo ativo);
- fundamentadas e registradas as 1.171 retenções por critérios técnicos e editoriais estritos, preservando os 75 itens já publicados e os 34 excluídos sem publicação automática não autorizada.

## Não publicado — plano de saneamento das questões de PDF pendentes

- documentadas as quatro frentes para tratar 1.251 questões pendentes, com decisões por ID, conferência de gabarito definitivo, revisão de comentários, conciliação taxonômica e gates de importação;
- preservados como limites do plano os 34 IDs excluídos, as 75 questões publicadas e os arquivos originais.

## Não publicado — exclusões do conjunto pendente de questões

- retirados 34 IDs do manifesto de pendências: 19 com alerta de desatualização, 5 com tópico ambíguo, 5 com conflito entre assunto e tópico e 5 duplicados entre provas;
- preservadas as fontes originais e registrada lista auditável de exclusões; os 75 itens publicados e seus lotes permanecem intactos.

## Publicado — questões extraídas de PDF (24/10/2026)

- conciliadas 1.360 questões de 16 provas com o catálogo atual de disciplinas e tópicos do site, sem alterar as 112 questões já publicadas;
- preparados 19 lotes técnicos com 75 questões de gabarito marcado como definitivo e sem alerta de desatualização, fontes com SHA-256 verificável, manifesto de retenções e 11 imagens internas regravadas;
- importados e verificados no Supabase os 19 lotes e suas 75 questões publicadas; as 11 imagens responderam HTTP 200 como `image/png` no domínio público;
- documentados o modelo relacional, os bloqueios de taxonomia e a revisão editorial humana ainda pendente.

## Não publicado — fundação técnica de SEO

- adicionados `robots.txt` e sitemap gerados pelo Next.js, com exposição também na raiz do domínio por Edge Functions do Netlify;
- consolidada a landing em `https://proconcursos.com.br/` por canonical e alinhados os canonicals das páginas institucionais;
- impedida a indexação de login, administração e toda a área autenticada, sem alterar suas proteções de sessão;
- corrigido o título duplicado da página administrativa e excluídos arquivos públicos de metadata do proxy de autenticação.
- adicionados Open Graph, Twitter Cards e dados estruturados verificáveis de organização e website às páginas públicas.
- removida a consulta Supabase do proxy em páginas institucionais e na prévia pública da landing para requisições `GET` e `HEAD`, preservando autenticação em mutações e áreas privadas.
- publicadas páginas de sobre, metodologia editorial, política de IA e correções com limites explícitos, responsabilidade humana e sem credenciais acadêmicas artificiais.
- criado o hub público de guias e disponibilizado para revisão o primeiro conteúdo aprofundado sobre estudo por resumos, mantido fora do índice até a conferência editorial final.
- criada imagem social dedicada de 1200 × 630 pixels para Open Graph e Twitter Cards, preservando o logotipo oficial da marca.
- corrigido o contraste dos textos pequenos nas prévias da landing após auditoria Lighthouse de produção, preservando a identidade visual dos módulos.
- propagados os cabeçalhos privados fornecidos pelo Supabase quando há renovação de cookies, evitando que respostas com sessão sejam armazenadas por CDN ou proxy reverso.

## Não publicado — retorno seguro do Mercado Pago

- substituído o callback com query preexistente por uma rota intermediária que remove os parâmetros adicionados pelo provedor antes de redirecionar para a página de assinatura;
- evitada a URL malformada com dois caracteres `?`, sem usar dados do navegador para conceder acesso ao conteúdo.
- corrigida a paginação da consulta de pagamentos autorizados para o limite aceito pelo Mercado Pago, permitindo que a reconciliação atualize assinatura, transação e acesso.

## Não publicado — auditoria de prontidão para lançamento

- atualizado o progresso após o primeiro cadastro Google sintético completo, mantendo como gates a publicação da higiene OAuth, a matriz visual de acesso, a recuperação remota, os alertas operacionais e a rotação do token administrativo;
- removidos `code`, `state`, `next` e erros transitórios de OAuth antes de renderizar páginas autenticadas, com redirecionamento `303`, resposta sem cache e política `no-referrer` no callback;
- auditados em produção login Google, navegação autenticada, persistência, RLS, integrações entre módulos, cabeçalhos de segurança e responsividade em desktop, tablet e celular;
- confirmados o deploy da `origin/main`, os gates automatizados, o backup lógico íntegro e sua cópia off-site;
- registrado o veredito NO-GO até concluir cadastro/matriz visual com contas Google, backup nativo e recuperação Auth e preflight/alertas publicados.
- separados os preflights da aplicação e do host Windows de backup, impedindo que a frase de recuperação seja exigida ou copiada para a hospedagem;
- adicionado gate verificável para tarefa agendada, backup recente, descriptografia, chave portátil e hashes dos três artefatos off-site.
- ampliado o teste remoto para cobrir leitura do acervo por visitante, estados pendente, expirado, cancelado e ativo, além do bypass administrativo somente após TOTP/AAL2.
- corrigida a coleta Auth do backup para preservar identidades OAuth e adicionado restore destrutivo com trava de destino local, reconstrução de banco/Auth/Storage, validação de 98 chaves estrangeiras e smoke RLS.
- confirmada no painel da Netlify a publicação do PRO Legis em `main@486d693`, igual a `origin/main`, com o gate de release correspondente aprovado no GitHub.
- corrigida a política Netlify do Site para exigir aprovação de previews não confiáveis e marcadas como segredo as credenciais administrativas do PRO Legis, ficando pendente a rotação coordenada do token administrativo inspecionado.
- confirmado pela API autenticada do Supabase que o projeto de produção está sem PITR e sem backups nativos disponíveis, mantendo o gate operacional de recuperação como bloqueador do lançamento.
- documentados os fluxos de recuperação Google OAuth/TOTP sem bypass, os gates de retorno e o roteiro cronometrado para medir RPO/RTO completo em ambiente remoto isolado.

## Não publicado — endurecimento operacional da Fase 0

- bloqueado novo checkout enquanto houver assinatura `pending`, `past_due`, ativa ou em teste ainda vinculada ao usuário;
- preservado em tabela própria o histórico de todas as assinaturas dos provedores, sem substituir vínculos antigos;
- registrada a execução da reconciliação financeira, ampliada sua frequência para seis horas e adicionado alerta genérico de falha;
- adicionado health check sem cache e sem dados sensíveis para banco e heartbeat financeiro;
- derivado das migrations o inventário integral do backup, incluindo Questões e tabelas operacionais futuras;
- adicionadas chave portátil por frase de recuperação e cópia off-site com conferência SHA-256;
- adicionada configuração interativa da frase de recuperação, protegida localmente por DPAPI e injetada somente no processo da tarefa agendada;
- removida a dependência de carregamento do módulo PowerShell Security na persistência e proteção da frase, usando diretamente as APIs do Windows e do .NET;
- adicionados gate de release no GitHub e verificação obrigatória antes do build Netlify;
- corrigida a versão transitiva vulnerável de `source-map-js` sem downgrade ou mudança incompatível;
- atualizados os seis baselines visuais para a identidade atual do PRO Questões, eliminando falhas obsoletas em mobile, desktop e nos três temas;
- documentados rollout, rollback, restore trimestral e gates externos obrigatórios antes de cobranças reais.

## Não publicado — área de questões e comandos do Planner

- ampliada a área útil do PRO Questões em monitores largos, mantendo o limite anterior em telas menores;
- adicionado em cada bloco do Planner um comando direto para remoção da grade, com confirmação, persistência autenticada e opção de desfazer.

## Não publicado — marca correta no cabeçalho do PRO Questões

- o cabeçalho lateral, recolhido e móvel agora identifica a rota de questões e exibe a marca própria do módulo;
- mantida a marca PRO Resumos nas demais rotas do painel.

## Não publicado — ícone de acesso ao PRO Questões

- substituído o ponto de interrogação pela letra `Q` nos menus lateral, recolhido e móvel, preservando acessibilidade e estados visuais.

## Não publicado — identidade própria do PRO Questões

- substituído o wordmark montado por uma marca completa e transparente, com símbolo, versão clara, versão escura e ícone compacto;
- preservadas legibilidade, proporção e acessibilidade nos temas Claro, Noturno e Sépia, na landing e no módulo de questões.

## Não publicado — saneamento de marcadores técnicos

- bloqueada na API e no CLI a importação de `content_markdown` com marcadores editoriais `@@@`;
- convertido o resíduo editorial do módulo Bens Públicos em cabeçalhos Markdown, preservando seções e flashcards.

## Não publicado — atualização de segurança das dependências

- atualizados Next.js e `eslint-config-next` para 16.3.8 e Sharp para 0.35.5;
- atualizados os transitivos corrigíveis pelo npm, incluindo DOMPurify;
- mantida sem alteração a cadeia vulnerável exclusiva do ESLint, pois a correção automática disponível exige downgrade incompatível para Next.js 14.

## Não publicado — reorganização da navegação

- priorizados no topo do menu Início, PRO Questões, PRO Resumos e PRO Legis;
- mantidos Planner e Notas em um bloco próprio de estudo;
- movidos Preferências e Conta para o rodapé compartilhado entre desktop e mobile.

## Não publicado — fundação segura do módulo Questões

- criada migration aditiva do módulo com catálogo canônico de disciplinas, vínculos com tópicos, questões, alternativas, gabaritos, explicações, tentativas, preferências e estruturas de comentários;
- isolado o gabarito da Data API e adicionadas RPCs de listagem, resposta idempotente, ocultação/revisão e estatísticas pessoais;
- adicionados RLS, privilégios mínimos, validação diferida de publicação, tipos TypeScript e suíte pgTAP de 27 verificações entre usuários;
- adicionados testes estáticos de segurança e validação limpa da migration em PostgreSQL 18.6 isolado, com 27/27 verificações pgTAP aprovadas;
- aplicada a migration 029 em produção após `db push --dry-run` confirmar que era a única pendência; a repetição do pgTAP no PostgreSQL 17 remoto permanece pendente.
- integrada a rota protegida `/dashboard/questoes` com uma questão por vez, filtros, resposta corrigida no servidor, comentário didático, estatísticas, revisão e ocultação;
- adicionados o wordmark leve `PROQuestões`, o acesso na navegação da área do aluno e uma demonstração exclusivamente visual na landing pública.
- corrigida a renderização server-side da página usando uma RPC de catálogo com menor privilégio, fallback para consultas auxiliares, favicon no domínio raiz e preload apenas acima da dobra.
- definido o contrato versionado `pro-questions/v1`, com hashes, procedência, mapeamento explícito de tópicos e importação transacional idempotente;
- publicada uma amostra auditável de Direito Administrativo exclusivamente a partir do arquivo `ATUALIZADO`, com 12 questões válidas ligadas aos tópicos existentes.
- arquivada a disciplina legada `Geral` no catálogo canônico e restringidos os filtros de questões a disciplinas com tópicos ativos, preservando `topics.discipline` para compatibilidade.
- reforçada a identidade visual violeta/ciano do PROQuestões e compactadas as alternativas com tipografia própria, alvos acessíveis e disposição responsiva para certo/errado.
- reservado no mobile o espaço do cabeçalho fixo para impedir que ele cubra o wordmark e o topo do hero de Questões.
- adicionados controles responsivos de questão anterior e próxima, com histórico local, avanço sem resposta e indicação do fim do filtro sem apagar a questão atual.
- importado e verificado um lote atômico de 100 questões adicionais de Direito Administrativo, distribuídas por 10 tópicos ativos, com 328 alternativas, 100 gabaritos, 100 comentários didáticos e trilha integral de auditoria.
- aprimorado o importador administrativo com seleção limitada e balanceada, exclusão de lotes anteriores e verificação pós-importação de hashes e relações persistidas.
- alinhada a identidade visual da área de notas aos demais módulos autenticados, com hero responsivo, resumo do acervo e botões principais com alvos táteis acessíveis.
- estabilizada a formatação de data das notas no fuso de São Paulo para eliminar divergência de hidratação entre servidor e navegador.
- priorizado o carregamento da variante visível dos logos acima da dobra no dashboard e nas telas de acesso, sem baixar antecipadamente a variante oculta.
- uniformizada a identidade dos módulos auxiliares com um hero compartilhado e ampliados os alvos táteis de navegação, temas, Questões e páginas públicas.
- adicionada regressão visual automatizada da identidade compartilhada em 390 px e 1440 px, cobrindo os temas Light, Dark e Sépia com baselines versionados e execução em CI.
- removido o espaçamento móvel duplicado no topo do PROQuestões e reduzida a altura inicial da lista de disciplinas do Planner em telas pequenas, aproximando a grade sem sacrificar nomes completos ou rolagem interna.
## Não publicado — planejamento do módulo Questões

- definido o projeto do módulo Questões com alternativas arquiteturais, MVP leve no Supabase, comentários didáticos e de usuários, busca, estatísticas pessoais e ocultação reversível;
- aprovadas a arquitetura Supabase integrada, a navegação de uma questão por vez e a discussão pseudônima sob demanda;
- planejados catálogo canônico e relações muitos-para-muitos para vincular questões a disciplinas e tópicos por identificadores estáveis, preservando o campo legado durante a transição;
- documentados modelo de dados, RLS, proteção do gabarito, moderação, fases, testes, critérios de aceite, metas de desempenho, rollout e rollback;
- mantida a implementação funcional fora deste checkpoint de planejamento.

## Não publicado — robustez das personalizações por usuário

- persistido o tema Light, Dark ou Sépia na conta, com renderização inicial no servidor e sincronização entre abas;
- protegida a edição de notas contra sobrescrita silenciosa por outra aba ou dispositivo;
- tornadas idempotentes a exclusão e a reconciliação periódica de imagens órfãs de notas;
- ampliado o teste RLS de dois usuários para realces e metadados privados de imagens.

## Não publicado — gerenciamento de realces

- adicionada uma lista dos realces recentes no painel de estudo, com trecho identificável, troca de cor e exclusão direta;
- adicionado um botão discreto de exclusão junto ao próprio texto realçado ao passar o mouse, mantendo a lista como alternativa acessível e para telas touch;
- adicionada confirmação contextual rápida para inserir um realce após selecionar texto, já usando a cor escolhida no marca-texto;
- preservado o feedback de salvamento automático nas edições de cor e exclusões;
- incluída atualização autenticada e isolada por usuário na API de realces.

## Não publicado — Planner semanal de estudos

- criada a rota autenticada `/dashboard/planner` e o link “Planner” na navegação da área do aluno;
- adicionados planos pessoais de uma a quatro semanas, faixa diária e intervalos configuráveis;
- implementados criação, edição, exclusão e movimentação por arrastar de blocos de disciplinas, com formulário acessível como alternativa;
- adicionada a migration 026 com RLS, limites de integridade, prevenção transacional de sobreposição e isolamento por usuário;
- adicionada a dependência `@dnd-kit/core` para interação por mouse, toque e teclado;
- migration 026 aplicada no Supabase remoto e isolamento validado com dois usuários temporários, removidos ao final do teste.
- adicionados redimensionamento direto da duração por gesto ou teclado, cópia segura para a semana seguinte e restauração do último bloco excluído;
- a cópia semanal recusa semanas de destino já preenchidas e nunca sobrescreve horários silenciosamente.
- simplificada a operação principal para arrastar, redimensionar e salvar automaticamente; criação, edição e exclusão manual de horários agora aparecem somente em “Configurações”.
- corrigida a detecção do slot de destino para aceitar também horários intermediários de 15 minutos, como 13:15, 13:30 e 13:45, preservando o arraste por teclado.
- exibidos por completo os nomes das disciplinas no menu do Planner, com quebra de linha e sem o rótulo redundante de arraste em cada cartão.

## Não publicado — remoção da disciplina Geral

- arquivados de forma recuperável os três módulos e as 26 seções classificados como `Geral`, após backup exportável;
- confirmado que o conteúdo removido era agregado ou redundante em relação à disciplina `Auditoria`;
- preservados sem alteração os 24 módulos e as 76 seções ativas de `Auditoria`;
- removida `Geral` do inventário do plano de revisão.

## Não publicado — consolidação das revisões disciplinares

- auditadas todas as branches locais, remotas e worktrees de revisão acessíveis;
- confirmadas na `main` as 16 disciplinas marcadas como concluídas no plano de revisão;
- confirmado que nenhuma revisão disciplinar concluída permanece exclusiva de branch;
- mantido fora da integração o registro histórico `9a8ae01`, por ter sido substituído pela revisão de AFO mais completa `cd00e2b` já presente na `main`.

## Não publicado — revisão de Direito Tributário

- revisados funcional, visual e juridicamente os 21 resumos e as 306 seções ativas de Direito Tributário;
- aplicadas 41 correções jurídicas e ajustes editoriais em 76 seções, incluindo reforma tributária, IPVA, ITCMD, ICMS, IPTU, COSIP, anterioridades e administração do IBS;
- saneados títulos, seções vazias, HTML residual, Mermaid incompatível e valores monetários que acionavam KaTeX indevidamente;
- arquivado de forma recuperável o módulo legado de 306 seções que duplicava os 21 módulos ativos;
- importados e reexportados os 21 módulos com preservação das identidades permanentes e dos 828 flashcards;
- validados 106 mapas, 32 seções com tabelas, as 21 rotas, os três temas e o viewport mobile de 390 × 844;
- registrado que os flashcards foram preservados, mas permanecem fora desta revisão de conteúdo.
## Não publicado — autenticação exclusiva pelo Google

- removidos do login público e da área de Conta os fluxos de cadastro, magic link, recuperação e troca de senha;
- migrado o formulário administrativo para Google OAuth com papel administrativo e TOTP/AAL2 obrigatório;
- adicionada rejeição defensiva de sessões sem identidade Google no callback, proxy e guardas server-side;
- alterado o bootstrap administrativo para promover somente conta Google existente, sem criar senha temporária;
- preparada a configuração local para bloquear novos cadastros por e-mail e documentada a desativação remota após deploy e smoke autenticado.

## Não publicado — CTA de assinatura e transparência de segurança

- corrigido o CTA `ASSINAR` do cabeçalho e o CTA principal da landing para preservar o destino da assinatura durante o login;
- explicado no login que a senha Google não é recebida pelo PRO Concursos e que somente dados básicos autorizados são usados para criar a conta;
- detalhado na landing e na assinatura que os dados completos do cartão permanecem no provedor e que o acesso depende de webhook assinado e reconsulta à API oficial.

## Não publicado — redirecionamento seguro para checkout hospedado

- permitidos na diretiva CSP `form-action` somente os hosts de checkout já validados no backend para Mercado Pago e PayPal;
- preservadas as restrições `base-uri`, `object-src` e `frame-ancestors`, sem curingas ou liberação genérica de formulários externos.

## Não publicado — deploy da configuração Mercado Pago

- excluída da detecção de segredos da Netlify somente a variável não sensível `MERCADO_PAGO_ENVIRONMENT`, cujo valor público `production` aparece legitimamente no bundle;
- mantida ativa a varredura para Access Token, assinatura do webhook e demais credenciais reais.

## Não publicado — identificação do fornecedor e condições de lançamento

- registrados nas páginas institucionais o fornecedor pessoa física, endereço, e-mail, responsável pelo atendimento e prazo de resposta de até 24 horas;
- definido em R$ 9,90 por mês o preço de lançamento e informado o direito de arrependimento em até 7 dias para contratações pela internet;
- sincronizados a documentação de pagamentos e os fallbacks visuais da assinatura com o preço definitivo de lançamento.

## Não publicado — revisão visual e de conteúdo de Análise de Balanços

- revisados funcional, visual e semanticamente os 4 resumos e as 4 seções de Análise de Balanços;
- corrigidos e recompostos conceitos, fórmulas e tabelas de análise vertical, análise horizontal, liquidez, solvência, retorno, payback e alavancagem financeira;
- validados com sessão autenticada 5 tabelas e 22 blocos matemáticos em desktop, mobile e nos temas Light, Dark e Sepia;
- importados os 4 módulos e confirmadas por reexportação as identidades, a ordem e a correspondência semântica integral;
- registrado que a disciplina não possui flashcards, gráficos ou mapas Mermaid.

## Não publicado — revisão de Administração Pública

- revisados funcional, visual e semanticamente os 12 resumos e as 40 seções de Administração Pública;
- corrigidos conceitos de evolução administrativa, governança, governo digital, transparência, LAI, LRF, políticas públicas, gestão de pessoas, planejamento e estruturas organizacionais;
- restauradas estruturas comparativas em tabelas e fluxos Mermaid, com validação autenticada em desktop, mobile e nos temas Light, Dark e Sepia;
- importados os 12 módulos com preservação explícita dos 120 flashcards e confirmação de persistência por reexportação;
- registrada como ressalva editorial a sobreposição dos módulos 007 a 012 com Administração Geral, sem reclassificação automática.

## Não publicado — pagamentos, conta e canal LGPD

- cancelamento de assinatura agora ocorre no backend, com validação da sessão, da origem e do estado confirmado pelo Mercado Pago ou PayPal, preservando apenas o período já pago;
- webhooks do Mercado Pago deixam de usar ID e data do corpo para idempotência ou ordenação, e pagamentos passam a ser vinculados explicitamente à assinatura antes de estorno ou chargeback revogar acesso;
- estornos, reversões e chargebacks dos dois provedores agora criam bloqueio financeiro persistente, impedindo reativação por webhook ou reconciliação posterior até revisão operacional explícita;
- bloqueado o replay de evento ativo antigo sobre estado financeiro mais novo no banco;
- criada área de Conta separada das preferências de estudo, com identidade, recuperação de senha, assinatura e solicitações de privacidade;
- criado canal LGPD público e autenticado, com protocolo, validação server-side, limite diário e RLS;
- adicionadas as migrations 024 e 025 e teste pgTAP negativo com dois usuários para notas, progresso, preferências, entitlements e solicitações LGPD.
- migrations 024 e 025 aplicadas no Supabase remoto e 18 verificações RLS com dois usuários reais temporários passaram em produção, incluindo o bloqueio contra replay financeiro, com remoção das fixtures ao final;
- auditoria da configuração confirmou senha mínima de 12 caracteres, requisitos de maiúscula/minúscula/número, reautenticação e TOTP; plano Free, proteção HIBP e backups permanecem como bloqueadores operacionais.

## 2026-09-14 — Logos transparentes na landing e no dashboard

- Remove o cartão branco aplicado ao logo da landing e usa uma variante horizontal com transparência real e wordmark claro para a superfície escura.
- Ajusta escala, respiro e limites responsivos dos logos do PRO Resumos na navegação desktop, recolhida e mobile.
- Mantém variantes transparentes próprias para contraste nos modos claro, escuro e sépia, sem fundos incorporados aos assets.

## Não publicado — página inicial após login

- limitada a escolha de página inicial a PRO Resumos, PRO Legis, Notas e Configurações;
- removidas disciplinas como destino de login, preservando-as apenas no filtro de disciplinas visíveis;
- adicionados destinos seguros para Notas e Configurações e compatibilidade para preferências antigas por disciplina, que agora abrem o PRO Resumos.

## Não publicado — revisão jurídica de Direito Empresarial

- reaberta e concluída a revisão integral dos 3 resumos e das 29 seções após o smoke autenticado revelar repetição em Sociedades;
- corrigidos conceitos e regras de empresário, incapaz, escrituração, trespasse, nome empresarial e desconsideração da personalidade jurídica;
- eliminadas duplicações e atualizadas regras de sociedades simples, limitada, cooperativa e anônima, inclusive quóruns alterados pela Lei 14.451/2022;
- corrigidos sujeitos, responsabilidade, apresentação, protesto e execução de títulos de crédito, cheque e duplicata, com inclusão da duplicata escritural;
- preservados os 29 `section_id`, UUIDs, `stable_key`, flashcards, mnemônicos e mapas Mermaid;
- importação aprovada no preflight e reexportação confirmou correspondência semântica exata dos três módulos publicados.

## Não publicado — identidade visual dos Resumos

- aproximado o dashboard e a leitura dos Resumos da identidade visual da landing page, com superfícies preto-azuladas, azul-marinho, violeta e dourado;
- aplicado hero escuro no catálogo e nos módulos, barra de estudo escura, cartões com profundidade discreta e cores próprias por disciplina;
- ampliada a área de leitura de forma proporcional ao dispositivo, até 1.600 px em monitores largos, preservando a ocupação integral em telas pequenas;
- aumentada a barra de rolagem do conteúdo para 12 px no desktop e 10 px no mobile, com degradê azul-escuro e laranja no Chrome/Edge e fallback azul compatível no Firefox;
- preservados os temas Light, Dark e Sepia, as cores semânticas, o conteúdo, o comportamento e a responsividade existentes.

## Não publicado — identidade estável e versionamento dos resumos

- adicionados UUID permanente e chave semântica única por tópico para as 2.286 unidades de conteúdo existentes;
- migradas notas, progresso e destaques para referência canônica por UUID, mantendo `section_id` apenas como alias transitório;
- substituída a exclusão editorial por arquivamento lógico de tópicos e seções, com data, motivo e preservação dos dados pessoais;
- criado histórico imutável de revisões e backfill de uma revisão inicial por unidade de conteúdo;
- adicionados estados de migração dos destaques (`active`, `migrated`, `needs_review` e `orphaned`) e preservado o contexto original da âncora;
- importações destrutivas agora exigem manifesto validado, estratégia para dados pessoais, relatório prévio de impacto e aplicação atômica;
- bloqueados hard delete editorial, alteração de revisões e manifesto com hash divergente no próprio banco;
- migration 022 aplicada no Supabase remoto, com 2.286 identidades e revisões confirmadas e nenhum UUID, `stable_key` ou ponteiro de revisão nulo.

## Não publicado — organização dos crimes da Parte Especial

- reorganizado o resumo `parte-especial-do-codigo-penal` de 21 agrupamentos editoriais para 82 crimes individualizados;
- mantidas qualificadoras, causas de aumento, formas equiparadas e disposições comuns dentro do crime correspondente;
- removidos da indexação títulos genéricos como “Seção”, “Tipos”, “Disposições comuns”, “Aumento de pena” e nomes de categorias;
- ocultados o ordinal e a nomenclatura “Seção” somente nesse resumo, mantendo inalterada a apresentação dos demais módulos;
- preservados o conteúdo, os 3 callouts e o mapa Mermaid; não havia flashcards, notas, destaques ou progresso vinculados às seções reorganizadas;
- confirmada por reexportação a persistência exata das 82 seções no Supabase.

## Não publicado — revisão visual e correção jurídica de Direito Penal

- percorridos em produção os 3 resumos e as 43 seções da disciplina, sem avaliar ou alterar flashcards;
- validados 3 mapas Mermaid, 6 tabelas, desktop e viewport móvel de 390 × 844, sem regressão visual ou funcional da aplicação;
- aplicadas 18 correções controladas em 9 seções, incluindo feminicídio, vicaricídio, lesão corporal, art. 122, extorsão, falsidades e comunicação falsa de crime;
- corrigidos separadores indevidos e uma célula vazia em tabela de conteúdo;
- adicionada rotina reexecutável com prévia, confirmação explícita, proteção contra concorrência e verificação das 43 seções;
- limitadas as escritas no Supabase a `content_markdown` e `callouts`, preservando flashcards, IDs, títulos, ordem, mnemônicos e Mermaid.

## Não publicado — revisão visual e correção jurídica de Direito Constitucional

- percorridos em produção os 15 resumos e as 105 seções da disciplina, sem avaliar ou alterar flashcards;
- validados 9 mapas Mermaid, 8 tabelas, temas Light, Dark e Sepia, desktop e viewport móvel de 390 × 844, sem regressão visual ou funcional;
- aplicadas 64 correções controladas em 30 seções, com base no texto constitucional vigente e em fontes oficiais do STF;
- atualizados nacionalidade, guardas municipais, servidores, Poderes, controle de constitucionalidade, intervenção, seguridade, processo legislativo, direitos políticos e foro por prerrogativa;
- adicionada rotina reexecutável com prévia, proteção contra concorrência, confirmação explícita e verificação das 105 seções;
- limitadas as escritas no Supabase a `content_markdown` e `callouts`, preservando flashcards, IDs, títulos, ordem, mnemônicos e Mermaid.

## Não publicado — correção editorial de Português

- revisadas novamente as 37 seções dos seis módulos de Português, com flashcards explicitamente fora do escopo;
- aplicadas 72 correções controladas em 20 seções, abrangendo ortografia, morfologia, sintaxe, tipologia textual e redação oficial;
- adicionada rotina reexecutável com prévia, proteção contra concorrência, confirmação explícita e verificação de persistência;
- limitadas as escritas no Supabase a `content_markdown` e `callouts`, preservando IDs, títulos, ordem, mnemônicos, mapas e flashcards.

## Não publicado — revisão visual e de conteúdo de Português

- percorridos em produção os 6 resumos e as 37 seções da disciplina, sem incluir flashcards;
- validados 12 mapas Mermaid, 8 tabelas responsivas, temas Light, Dark e Sepia, viewport móvel de 390 × 844 e desktop;
- não encontrada regressão visual ou funcional; registradas no plano duas falhas textuais objetivas e uma afirmação que exige revisão editorial com fonte.

## Não publicado — plano de revisão visual e de conteúdo

- inventariadas as 30 disciplinas disponíveis no PRO Resumos em um checklist operacional;
- definida a revisão integral de todos os resumos, seções, gráficos, Mermaid e mapas mentais, com flashcards fora do escopo;
- limitada a execução a uma disciplina por comando, com correção automática dos erros visuais e funcionais encontrados na disciplina autorizada.

## Não publicado — Mermaid em conteúdo Markdown

- blocos cercados com a linguagem `mermaid` agora usam o visualizador client-only já adotado pelos mapas estruturados;
- aplicada antes da renderização a mesma validação de segurança usada pela API de importação;
- mantido o código-fonte do diagrama em fallback recolhido e acessível, sem habilitar HTML bruto no Markdown.

## Não publicado — limite efetivo dos webhooks

- substituída a leitura integral dos webhooks de Mercado Pago e PayPal por leitura JSON limitada a 256 KiB durante o streaming;
- rejeitados `Content-Length` excessivo, bytes efetivos acima do limite, MIME incorreto e UTF-8 inválido antes da validação do evento;
- preservadas validação estrutural, assinatura, idempotência e atualização de entitlement dos provedores.

## Não publicado — imagens privadas e limites das notas

- substituído o armazenamento Base64 por upload autenticado em bucket privado, com URL interna acessível somente pelo proprietário;
- validados bytes, MIME, dimensões, quantidade de quadros e tamanho antes da recodificação WebP sem metadados;
- limitados corpo do upload, saída processada, quantidade de imagens por nota, total de notas/imagens por usuário e caracteres da nota;
- adicionada limpeza compensatória quando o salvamento falha e limpeza dos anexos quando notas ou referências são excluídas;
- preservadas autenticação, MFA administrativo, entitlement e RLS sem uso de Service Role no fluxo de imagens.

## Não publicado — mensagens funcionais das preferências

- removidas da interface as referências a migrations, tabelas, colunas e Supabase;
- substituídos detalhes internos por mensagens funcionais temporárias;
- mantido diagnóstico server-side somente com código validado e categoria operacional.

## Não publicado — nome acessível da navegação móvel

- sincronizados `aria-label` e `title` dos acionadores móveis com o estado aberto ou fechado;
- mantidos `aria-expanded` e `aria-controls`, com acionamento alternável nos dois layouts da navegação.

## Não publicado — redirecionamento HTTP das páginas de estudo

- antecipado no proxy o redirecionamento de visitantes anônimos para o login, antes da renderização do tópico;
- preservados no redirecionamento os cookies renovados pelo Supabase;
- mantidas no Server Component as verificações completas de MFA e assinatura.

## Não publicado — limite do corpo da importação

- protegida `POST /api/import` com autenticação antes da leitura e limite de 1 MiB;
- exigido `Content-Type: application/json` e validados tanto `Content-Length` quanto os bytes efetivamente recebidos;
- preservado o contrato Zod existente e adicionadas respostas `413`, `415` e `400` para falhas de transporte e JSON.

## Não publicado — minimização de logs de pagamentos

- removidos logs temporários com corpo bruto de respostas dos provedores;
- removido o log do payload de checkout que continha UUID e trecho do e-mail do pagador;
- preservado somente o diagnóstico estruturado e allowlisted da rota de checkout.

## Não publicado — cabeçalhos defensivos do PRO Resumos

- alinhados os cabeçalhos de segurança do `/resumos` ao baseline do PRO Legis;
- adicionadas políticas contra framing, MIME sniffing, referrer excessivo e acesso a câmera, geolocalização e microfone;
- adicionada CSP estrutural compatível com os recursos atuais e removida a divulgação de `X-Powered-By`.

## Não publicado — preferências do Dashboard em produção

- aplicada no Supabase remoto a migration `020_add_user_start_page_preference.sql`, única migration pendente;
- disponibilizadas as colunas `start_module` e `start_discipline` usadas pela tela de configurações;
- validado em sessão autenticada o salvamento e a persistência das preferências existentes, preservando o isolamento por usuário.

## Não publicado — atualização de segurança do Next.js

- atualizado `next` e `eslint-config-next` de `16.3.0` para `16.3.4`;
- atualizadas as dependências transitivas vulneráveis `sharp` para `0.35.4` e `baseline-browser-mapping` para `2.11.22`;
- eliminado o achado SEG-01: `npm audit --omit=dev` passou de três vulnerabilidades de produção para zero, e a auditoria completa também terminou sem vulnerabilidades.

## Não publicado — navegação e CTAs da landing

- adicionados links no cabeçalho desktop para módulos e funcionalidades, com destinos compensados para o header fixo;
- reforçado o contraste e o foco visível do CTA secundário;
- substituído o apoio genérico por microcopy factual, sem prometer garantia ou cancelamento ainda não validados.

## Não publicado — produto visível na primeira dobra

- reorganizado o hero da landing em duas colunas no desktop, preservando leitura e empilhamento no mobile;
- adicionada prévia responsiva de resumos, progresso, anotações, flashcards e integração com o PRO Legis sem recurso externo;
- incluídos benefícios objetivos próximos aos CTAs e atualizado o progresso do plano de conversão.

## Não publicado — plano de conversão e identidade dos módulos

- versionado o plano priorizado de melhorias de UI/UX, design e conversão, com checklist e progresso por frente;
- padronizada a navegação dos logos nos cabeçalhos do PRO Resumos e registrado o bloqueio do ativo corporativo opaco.

## Não publicado — rótulos dos mapas mentais

- removidos da exibição dos mapas mentais os rótulos redundantes “inicia em” e “prossegue para”, sem alterar o conteúdo armazenado.

## Não publicado — página inicial personalizada

- adicionada preferência por usuário para abrir o PRO Resumos, o PRO Legis ou uma disciplina específica após o login;
- preservados destinos explícitos de links de autenticação e validada a preferência antes do redirecionamento;

## Não publicado — contraste da marca e acesso mobile na landing

- aplicada uma superfície clara à marca PRO Concursos para preservar a legibilidade sobre o fundo escuro;
- mantido o botão Entrar visível no cabeçalho mobile, com espaçamento responsivo para telas a partir de 320 px.

## Não publicado — substituição dos flashcards de Administração Geral

- adicionados 120 flashcards C/E dos anexos, distribuídos em 34 seções temáticas existentes;
- incluído importador administrativo com prévia, backup integral e rollback automático para substituições futuras da disciplina.

## Não publicado — substituição dos flashcards de Administração Pública

- adicionados 120 flashcards C/E dos anexos, distribuídos em 23 seções temáticas existentes;
- incluído importador administrativo com prévia, backup integral e rollback automático para substituições futuras da disciplina.

## Não publicado — navegação lateral profissional e responsiva

- unificados os estados ativo, hover, foco e clique com transições curtas e previsíveis em desktop e touch;
- removidos efeitos excessivos que causavam saltos visuais e corte dos tooltips no menu recolhido;
- refinados os controles de aparência, conta e recolhimento sem alterar rotas ou comportamento responsivo.

## Não publicado — transparência do logo institucional

- removido o fundo quadriculado incorporado ao logo PRO Concursos e preservada a arte original em PNG com canal alfa;
- atualizado o uso da marca na landing e nas páginas institucionais, sem a caixa branca compensatória.

## Não publicado — layout alinhado à prévia da landing

- alinhados o Dashboard e a navegação lateral à identidade escura, clara e roxa apresentada na prévia comercial;
- reorganizado o leitor de resumos em cartões responsivos, com cabeçalhos, progresso e pontos de prova mais compactos;
- aproximados os flashcards C/E da frente roxa e da ordem de ações exibidas na landing, preservando feedback, acessibilidade e os três temas.

## 2026-08-31 — reparo de ordinais repetidos em Mermaid

- identifica e reduz prefixos ordinais repetidos apenas em nós `etapa_N` gerados pelo LEIAUT;
- preserva sequências numéricas fora de linhas do tempo e amplia a auditoria administrativa dos diagramas publicados.

## Não publicado — legibilidade e reparo de flashcards anexados

- ampliada a tipografia do conteúdo de estudo, dos flashcards e dos rótulos essenciais sem alterar a hierarquia responsiva;
- corrigido o reconhecimento de gabaritos C/E sem ponto antes de `Comentário do Professor`, impedindo que resposta e justificativa sejam expostas no enunciado;
- adicionada reparação determinística e reversível dos cartões anteriormente afetados.

## Não publicado — aproximação visual entre Resumos e Legis

- neutralizadas as superfícies, tipografia, bordas, sombras e ações estruturais do PRO Resumos nos temas Light, Dark e Sepia;
- integrado o menu lateral às superfícies neutras de cada tema, com logo adaptativa e estados de navegação de maior contraste;
- preservadas as cores semânticas de disciplinas, alertas, marca-texto, mnemônicos, flashcards e respostas de fixação.

## Não publicado — catálogo de disciplinas

- substituído o ícone de Português por uma caneta, reforçando a associação com leitura e redação.

## Não publicado — substituição dos flashcards de Auditoria

- adicionado importador administrativo dos anexos CSV, com classificação explícita por seção de Auditoria;
- a substituição preserva backup integral e rollback automático, removendo somente os flashcards da disciplina antes de inserir os novos cards.

## Não publicado — revisão visual e de conteúdo de Auditoria

- revisados e republicados 24 resumos e 76 seções, com correções técnicas em 33 seções e preservação das identidades permanentes, ordenação e recursos didáticos;
- atualizadas referências e afirmações conforme NBC TA, NBC TI, NBC PA e Resolução CVM nº 23/2021 vigentes;
- corrigida no mobile a quebra de URLs longas em Markdown e a contenção do título principal do módulo;
- confirmada por reexportação a preservação exata dos 159 flashcards publicados, mantidos fora da revisão.

## Não publicado — substituição dos flashcards de Contabilidade Geral e Avançada

- substituídos 223 flashcards anteriores por 120 cards C/E distribuídos em 40 seções temáticas;
- incluídos backup prévio, rollback automático e classificador explícito para a importação segura dos CSVs.

## Não publicado — revisão visual e de conteúdo de Contabilidade Geral e Avançada

- revisados e republicados 32 resumos e 142 seções, com correções objetivas em 76 seções e preservação das identidades permanentes;
- corrigida a renderização de moedas e fórmulas KaTeX; validados em produção 24 mapas Mermaid, 40 tabelas responsivas e ausência de overflow global;
- adicionada à CLI a opção editorial `--preserve-flashcards`, que exige inventário e identidades exatos e atualiza o conteúdo sem escrever na coluna de flashcards;
- confirmada por reexportação a preservação exata dos 120 flashcards publicados, mantidos fora da revisão.

## Não publicado — substituição dos flashcards de Português

- adicionado importador administrativo dos CSVs fornecidos, sem dependência externa;
- padronizadas perguntas e assertivas no formato Certo/Errado e classificadas nas seções correspondentes;
- incluídos backup integral e rollback automático antes da substituição dos flashcards da disciplina.

## Não publicado — revisão visual e de conteúdo de Administração Geral

- revisados e republicados 11 resumos e 54 seções, com correções conceituais em 26 seções e preservação das identidades, ordenação e recursos didáticos;
- atualizados conceitos de teorias administrativas, planejamento, direção, qualidade, projetos, desempenho e gestão por processos;
- ajustada a escala responsiva do título principal para impedir quebra isolada de letra em módulos com nomes extensos;
- confirmada por reexportação a preservação exata dos 120 flashcards publicados, mantidos fora da revisão.

## Não publicado — restauração de flashcards e reparo Mermaid

- restaurados flashcards C/E removidos indevidamente, mantendo fora cartões estatísticos e cartões de letra da lei;
- detectado e reparado o ruído repetido de transporte que impedia o Mermaid de reconhecer o tipo do diagrama;
- mantido fallback seguro no cliente e backup administrativo antes de corrigir diagramas publicados.

## Não publicado — origem verificável dos flashcards

- bloqueada a importação de flashcards sem questão C/E rastreável das bancas CESPE/CEBRASPE, FCC ou FGV, com ano, concurso/cargo, identificador e confirmação de não anulação;
- incluída auditoria administrativa para remover somente cartões sem origem comprovável, preservando os conteúdos de estudo.

## Não publicado — landing e rodapés institucionais

- removidos da landing os blocos redundantes sobre assinatura, módulos futuros e o segundo CTA, reduzindo a extensão da página no celular;
- ampliado o rodapé público com identificação da marca e links funcionais para Termos, Privacidade, Suporte e Contato;
- adicionado ao dashboard um rodapé com acesso direto à assinatura e às orientações de cancelamento por provedor.

## Não publicado — comunicação comercial da landing

- removidas as referências a conta e acesso gratuitos, alinhando os CTAs ao modelo pago por assinatura mensal;
- destacada a oferta especial de lançamento sem fixar preço fora do fluxo de checkout;
- reposicionado no primeiro bloco o diferencial de resumos jurídicos estruturados e legislação oficial no mesmo ambiente.

## Não publicado — republicação de Contabilidade Geral e Avançada

- substituídos os materiais da disciplina por 32 tópicos e 142 seções revisados, com tabelas, fórmulas KaTeX, diagramas Mermaid e flashcards validados;
- preservados 26 `topic_id` existentes e removidas somente as oito versões antigas sem correspondência no novo conjunto;
- movido o tópico “Relatório de auditoria (NBC TA 700, 701, 705 e 706)” de Contabilidade para Auditoria, sem alterar Contabilidade de Custos.

## Não publicado — URLs canônicas dos resumos

- normalizados 30 `topic_id` fragmentados e os 89 `section_id` vinculados, preservando progresso, notas, realces e relações editoriais;
- mantidos redirecionamentos permanentes dos URLs antigos para os novos endereços canônicos;
- adicionada auditoria administrativa e validação compartilhada entre API e CLI para impedir novas palavras fragmentadas por hífens.

## Não publicado — altura adaptativa dos flashcards

- substituídas as cinco alturas estimadas pela quantidade de caracteres por dimensionamento baseado no conteúdo real da frente e do verso;
- removida a rolagem interna dos cartões, preservando o efeito 3D e um tamanho mínimo compacto em telas menores.

## Não publicado — identificação visual das disciplinas

- ampliada para 16 tons a paleta das disciplinas do Dashboard, com variações compatíveis com os temas Light, Dark e Sepia;
- adicionados ícones semânticos ao lado dos nomes das disciplinas, com fallback visual para novas matérias.

## Não publicado — paleta global Mermaid

- aplicada a todos os diagramas Mermaid a paleta azul-marinho, azul-claro e dourado suave, com equivalentes contrastados nos temas Dark e Sepia; setas, bordas e tipografia passaram a seguir a mesma hierarquia visual.

## Não publicado — flashcards de estudo

- renovado o deck de flashcards com superfícies de pergunta e gabarito mais claras, progresso visual, controles temáticos e feedback C/E integrado à paleta do site.

## Não publicado — mapas mentais

- redesenhado o painel Mermaid com paleta orientada pelos tokens do tema, canvas com grade sutil, controles refinados e acabamento consistente no modo ampliado.

## Não publicado — tabelas de estudo

- modernizado o acabamento das tabelas Markdown, com cabeçalho em gradiente aderente aos temas, divisões mais legíveis e destaque discreto da linha em foco.

## Não publicado — validação de títulos e Markdown importados

- bloqueia metadados técnicos, delimitadores de corte e tags `<br>` no conteúdo importado.

## Não publicado — fórmulas quantitativas

- adicionado suporte seguro a KaTeX no renderizador de Markdown, incluindo estilos responsivos para fórmulas em bloco.

## Não publicado — configuração de produção do Mercado Pago

- configurada a base pública de pagamentos como `https://proconcursos.com.br`, sem expor o módulo `/resumos` na URL comercial;
- mantidas as rotas internas do aplicativo somente nos retornos técnicos, login e reconciliação;
- definido provisoriamente o valor da assinatura em R$ 0,10 por mês;
- removida a rota de diagnóstico que realizava chamadas reais ao Mercado Pago.

## Não publicado — oferta e confiabilidade da assinatura

- separada a oferta para contas sem assinatura da página de gerenciamento já usada por assinantes;
- ampliado o botão do Mercado Pago, com cursor, estado de carregamento, preço de lançamento e vantagens enumeradas;
- explicitada na interface a renovação mensal automática após a primeira autorização;
- alinhado o payload de `/preapproval` ao contrato atual de assinaturas e adicionados diagnósticos seguros por categoria de erro;
- ajustado o webhook do Mercado Pago para confirmar o recebimento com HTTP 200.
- isolado o e-mail fictício exigido pelo Sandbox, impedindo seu uso quando o ambiente mudar para produção.
- adicionada classificação limitada do detalhe recusado pelo provedor, sem registrar payloads, e-mails ou mensagens integrais.
- removido da criação de assinatura o header de idempotência não documentado pelo endpoint `/preapproval` do Mercado Pago.

## Não publicado — pagamentos recorrentes

- definido em R$ 9,90 por mês o preço especial de lançamento da assinatura única;
- adicionados checkouts hospedados do Mercado Pago e PayPal para a assinatura mensal única do ecossistema;
- implementados webhooks com verificação de origem, reconsulta ao provedor, validação do plano e atualização server-side dos entitlements;
- adicionadas idempotência persistente, proteção contra eventos fora de ordem e validade defensiva do acesso;
- documentada a configuração segura de credenciais, planos, eventos e testes em sandbox.
- adicionada reconciliação diária autenticada para corrigir webhooks perdidos antes do vencimento defensivo do acesso.

## Não publicado — identidade visual do Dashboard

- adotados nos cabeçalhos do módulo Resumos e da configuração da biblioteca, nos títulos de disciplina e nos cards o estilo e a paleta atuais do PRO Legis: hero azul-escuro, base neutra, bordas superiores por categoria, ícones em fundos suaves e estados semânticos nos temas Light, Dark e Sepia.

## Não publicado — dados pessoais do PRO Legis

- adicionada a tabela canônica de realces jurídicos com RLS por usuário e validações de offsets, cores e contexto;
- reconciliado o histórico canônico das migrations remotas `015` e `016` antes da otimização;
- adicionada função autenticada que retorna notas e realces do artigo em uma única ida ao banco;
- criado índice composto para acelerar a leitura dos realces por usuário, fragmento e intervalo.

## Não publicado — navegação mobile da leitura

- corrigido o módulo de Resumos para ocupar toda a largura disponível em telas pequenas;
- convertido o acesso à navegação da página de estudo em uma aba sobreposta, retrátil e ancorada à esquerda, sem reservar espaço do conteúdo.
- reforçado o layout da leitura como coluna no mobile e linha somente no desktop, impedindo qualquer navegação futura de comprimir horizontalmente o conteúdo.

## Não publicado — integração entre Legis e Resumos

- adicionado filtro temporário por disciplina no Dashboard via query string, sem alterar as preferências salvas do usuário;
- preparado o destino direto do PRO Legis para os resumos de Direito Constitucional.

## Não publicado — landing do ecossistema PRO Concursos

- promovida a landing pública de `/resumos/landing` para o domínio principal por reescrita na borda, preservando o aplicativo em `/resumos`;
- adotada a nova marca PRO Concursos na página pública;
- adicionadas prévias visuais dos módulos Resumos e Legis, flashcards, anotações, marca-texto e temas Light, Dark e Sepia;
- comunicada a assinatura mensal única e a expansão futura do ecossistema.
- adicionada uma faixa clara na apresentação dos módulos para equilibrar a paleta escura e melhorar o descanso visual.

## Não publicado — correção da leitura e carregamento

- remove o sumário antigo e redundante da área de conteúdo, mantendo o progresso somente como checkbox no menu esquerdo;
- move o acesso ao marca-texto para o cabeçalho fixo da leitura, com rótulo sempre visível;
- confirma o salvamento dos realces por uma API autenticada antes de informar sucesso ao usuário;
- paraleliza a busca inicial do tópico e das seções e adiciona skeleton imediato durante navegações;
- corrige a documentação de autenticação para não direcionar usuários ao deploy Netlify legado.

## Não publicado — leitura e marca-texto

- removida da área de conteúdo a ação redundante de marcar seção como lida;
- convertidos os controles de progresso do menu lateral em checkboxes nativos;
- adicionada ferramenta de marca-texto com dez cores, remoção e salvamento automático;
- persistidos os realces por usuário e seção, com RLS e reancoragem textual defensiva.

## Não publicado — gateway Legis

- confirmado que o apex `proconcursos.com.br` é servido pela Netlify e que o 404 de `/legis` ocorre porque as regras ainda estão somente no deploy da branch de preview;
- documentado o procedimento de promoção das regras para produção.

## 2026-08-18

- Corrigido o retorno seguro do login e callback entre `/resumos` e `/legis`, preservando query de fragmento e rejeitando destinos externos.
- Adicionada regra de proxy do `/legis` para o origin Netlify do PRO Legis somente na branch de trabalho, ainda não promovida à produção.
- Adicionado link de navegação do Dashboard para o PRO Legis, com recarga completa entre zonas no mesmo domínio.
- Adicionada a migration segura e versionada do PRO Legis, com workflow editorial AAL2, RLS, progresso e respostas C/E calculadas no servidor.
- Atualizados os tipos compartilhados e o roteiro de validação RLS para cobrir o novo acervo e o isolamento entre usuários.
- Adicionada a migration de importação idempotente e workflow editorial do PRO Legis, sem conceder publicação à automação.
- Substituída a identidade visual do PRO Resumos por uma marca responsiva, com variantes horizontal, compacta e de alto contraste.
- Adicionado controle acessível para expandir ou recolher os resumos de cada disciplina no Dashboard.
- Endurecida a renderização Mermaid contra XSS persistente com validação compartilhada, modo estrito e sanitização explícita do SVG.
- Adicionada exclusão defensiva de arquivos `.env*` nos bundles de Functions da Netlify e documentada a exigência de deploy por checkout limpo.
- Configuradas na Netlify as chaves modernas publishable/secret do Supabase, com a credencial administrativa marcada como segredo.
- Consolidada em `TODO.md` a fila futura de segurança, pagamentos, webhooks, operação e privacidade.
- Reconciliadas as pendências com os hardenings já concluídos para evitar regressões e retrabalho.
- Registradas as recomendações futuras contra IDOR, enumeração e abuso das APIs administrativas.

## 2026-08-17

- Adicionada fonte de verdade server-side para direitos de acesso ao acervo.
- Restringida a leitura de tópicos e seções a assinaturas ativas ou administradores com MFA AAL2.
- Centralizada a autorização do acervo em uma DAL server-only, incluindo a Server Action de preferências.
- Corrigida a tela de assinatura para não declarar plano gratuito ativo sem confirmação do backend.

## 2026-08-14

- Endurecidos os grants do Data API, o `search_path` do trigger e os padrões de senha/MFA.
- Separado o token HTTP administrativo da credencial Supabase Service Role.
- Adicionado cadastro e desafio TOTP obrigatório para contas administrativas.
- Reconciliado o histórico remoto das migrations `001` a `007` após auditoria estrutural.
- Registrado que a proteção contra senhas vazadas permanece pendente por exigir plano pago na Supabase.
- Adicionada área protegida de gerenciamento da assinatura, acessível pelo nome/e-mail no rodapé do menu lateral.
- Ampliada discretamente a largura do menu lateral no desktop.
- Reposicionado o botão de recolher/expandir para uma faixa própria entre o cabeçalho e os itens do menu.

## 2026-08-13

- Corrigidos no PYGEM os títulos dos metadados `@@` da série de Auditoria sem alterar os nomes dos arquivos.
- Adicionada operação administrativa por `topic_id` para corrigir a disciplina de módulos importados.
- Adicionada rota dedicada e protegida por papel para login administrativo.
- Adicionado bootstrap local e seguro para conta administrativa confirmada.
- Documentadas as configurações de autenticação e a separação para assinatura.
## Correções recentes

- Adicionada auditoria financeira persistente e mínima para checkout e cancelamento, sem payloads, credenciais ou dados de cartão.
- Desabilitado e validado no Supabase de produção o provedor de e-mail/senha, mantendo autenticação Google e TOTP administrativo.
- Adicionado backup lógico criptografado do Supabase, verificação de restauração por integridade, retenção e instalador da tarefa diária do Windows.
- Corrigida a reconstrução do banco vazio para que migrations históricas aceitem o restore de dados após a criação do schema e não dependam de formatação textual específica do PostgreSQL, sem afrouxar a validação de bases preenchidas.
- Restaurados os privilégios CRUD server-side do `service_role` em reconstruções do banco, mantendo `anon` e `authenticated` sujeitos aos grants e às políticas RLS existentes.
- Tornada explícita a seleção de ambiente do PayPal e adicionado preflight que impede executar sandbox financeiro com credenciais de produção.

- Corrigido o posicionamento do botão de recolher/expandir o menu desktop, mantendo-o dentro da área visual do menu.

## 2026-11-30 — Legislação Aduaneira
- Seção Infrações e Penalidades Aduaneiras 01 corrigida, publicada no banco com CAS e reconciliada. Cobertura 31/31; preservados 30 conteúdos externos, vínculos, Finanças 7/7 e Ética 20/20. Tabelas convertidas em linhas responsivas para corrigir overflow mobile; seis cenários visuais aprovados. Aceite da disciplina permanece parcial porque o critério canônico de tabela não foi comprovado após a conversão. Nenhum deploy da aplicação.
