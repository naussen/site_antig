# Progresso geral — conferência de 28/11/2026

## Atualização de 02/12/2026 — Penal Especial 05–06 publicado

As duas seções finais do tópico Estatuto do Desarmamento foram revisadas, publicadas por CAS e reconciliadas. Matriz visual pós-publicação: 12/12 casos Light/Dark/Sepia × 375/1200 px; tabela 5×4 sem células vazias/cortes; zoom/overlay do mapa em seis casos; nenhum overflow. Penal Especial: 34/112 revisadas, 78 pendentes; permanece parcial. Evidência: `evidencias/desarmamento-05-06-20261202.json`. Contagens gerais mantidas: 27 aceitas, 22 parciais e 5 na fila. Tópico preenchido concluído em 6/6; decisão sobre o rótulo macro vazio continua pendente.

## Atualização de 01/12/2026 — Penal Especial 01–04 publicado

Quatro seções do Estatuto do Desarmamento foram publicadas e reconciliadas. A validação independente no leitor real passou em24/24 combinações Light/Dark/Sepia × 375/1200 px, com 300 comparações de células, rolagem horizontal testada, sem overflow da página e zoom/overlay do mapa. Legislação Penal Especial permanece parcial:34/112 revisadas,78 pendentes. Evidência: `evidencias/desarmamento-05-06-20261202.json`. Contagens globais inalteradas:27 aceitas,22 parciais,5 na fila.

### Diagnóstico pré-publicação — Legislação Penal Especial (Estatuto do Desarmamento 01–04) — 01/12/2026

Concluído diagnóstico somente leitura (`0` escritas no banco e `0` alterações de conteúdo) do próximo recorte prioritário após o aceite integral de Legislação Aduaneira (`31/31`, preservada a revisão `f044634f-858b-434f-9979-ca10f657b66d` de Infrações `01`): **`45 — Legislação Penal Especial`**, tópico `lei-10-826-03-estatuto-do-desarmamento` (`sort_order = 1`, `6` seções ativas), selecionando as **`4` primeiras seções (`lei-10-826-03-estatuto-do-desarmamento-sec-01` a `sec-04`)** e reservando `sec-05` e `sec-06` para o lote seguinte (após o qual será decidida a conciliação do rótulo macro vazio `estatuto-do-desarmamento-lei-10826`). Confirmadas no Supabase as `36` tópicos / `112` seções ativas (`full_discipline_sha256 = 4b69428826475408d6578cf333e6ab5e9b846d20f3a865e3ee23d8962a9692f8`), a preservação das `28` seções já lidas/publicadas (`18` distintas corrigidas em `19` CAS sob `1a55c99a1a26768c85a3400fca9e754d9766399624e245b08db09bccbfff987c`), a paridade `84/84` das seções pendentes com a fotografia inicial de `18/11/2026`, e a preservação de Finanças (`7/7`) e Ética (`20/20`). Examinados integralmente `4` textos, `5` callouts, `1` mapa Mermaid e `2` tabelas contra fontes primárias em `01/12/2026` (`Lei 10.826/2003` atualizada com `Leis 14.967/2024`, `15.306/2025` e `15.358/2026`; `Decreto 11.615/2023` e `Decreto 12.345/2024`; `Lei 8.072/1990`; Portal PF/Sinarm-CAC; precedentes STF/STJ). Contagens globais inalteradas: **`27` aceitas, `22` parciais e `5` na fila**.

## Atualização — 01/12/2026

A resolução visual da seção Infrações e Penalidades Aduaneiras01 foi publicada no banco com CAS e reconciliada: Legislação Aduaneira alcançou31/31 seções e aceite integral para a versão revisada do catálogo. O leitor real passou em24 combinações Light/Dark/Sepia × 375/1200; a fixture validou duas tabelas e a página não teve overflow. Nenhuma revisão jurídica foi reaplicada e nenhum código da aplicação foi alterado. O push documental b377e79 acionou separadamente deploy automático Netlify de produção 6b0e47ccb94c39c27fb7feec, concluído ready; a publicação do conteúdo ocorreu no banco.

## Resultado comprovado

**PRO Resumos:27/54 disciplinas com aceite da versão do catálogo (50,0%),22 parciais e5 na fila.** O percentual mede disciplinas com aceite registrado; não mede cobertura de edital nem qualidade integral de todos os materiais. Consulta administrativa somente leitura confirmou543 tópicos ativos e2.053 seções em54 disciplinas. Vinte disciplinas continuam sem seções ativas.

| Grupo | Situação e limite |
|---|---|
|27 aceitas|01,02,03,06,07,09,11,12,15,17–23,25–28,30,34–36,39,40,47. Aceites individuais preservados para suas fotografias/escopos.|
|22 parciais|20 disciplinas sem seções,04 Administração Pública e45 Legislação Penal Especial.|
|5 na fila|48 Matemática(2 seções),49 Matemática Financeira(2),50 Microeconomia(27),51 Português(37),52 Raciocínio Lógico(6):74 seções existentes. A adição de Português em dry-run continua proposta, não publicação.|

## Divergências corrigidas nos controles

- **03,07 e15:** fila/plano ainda parciais, mas relatórios e recibo `cobertura-macros-20261123/reconciliacao.json` já registravam aceite do catálogo. Incorporados os aceites existentes, sem novo aceite jurídico ou reaplicação. Populações atuais56,31 e185 seções coincidem com os recibos. Macros vazios redundantes de07/15 não geram resumo duplicado.
- **04:** substituída indicação genérica de tópicos vazios por lacunas especializadas efetivas: JMU, RISTM e CONAB.43 seções e três introduções já publicadas não esgotam os programas normativos.
- **45:** parcial. Atualização de02/12 confirma34/112 revisadas,24 seções distintas corrigidas em25 operações CAS; Estatuto do Desarmamento concluído em6/6, restam78 seções e decisão documentada sobre o macro vazio. Não confundir operações CAS com seções distintas.
- **40:**31/31 seções publicadas/reconciliadas, Regimes12/12 e Infrações01 concluída; aceite integral para a versão revisada do catálogo. A pendência de tabela foi resolvida sem restaurar tabelas ao texto publicado: informação permaneceu em prosa, o componente real passou em fixture com duas tabelas, e a causa do overflow (lista slash-separada no parágrafo do art.735) foi corrigida por espaçamento. 24 combinações visuais passaram, zero overflow. 30 seções externas, vínculos, Finanças7/7 e Ética20/20 preservados; contagens gerais27/22/5. Publicação no banco; nenhum código/deploy da aplicação.

## Correções publicadas e fases de execução

| Frente | Evidência e estado |
|---|---|
|ARM/AFO|Aceites23/11 e116/116 refutações tratadas;84 seções reconciliadas. Não reaplicar.|
|Ondas1–6|Recibos das ondas e relatórios individuais sustentam os aceites; Tributário23 tópicos/327 seções e Penal7/108 incorporam adições. Algumas validações visuais históricas foram amostrais, não censo visual.|
|Onda7 aceita|Estatística11/11; Informática55/55; Macroeconomia20/20; Ética20/20; Finanças7/7. Penal Especial45 permanece parcial (34/112), sem aceite integral.|
|Aduaneira40|30/31 seções publicadas e reconciliadas: Jurisdição01–05, Tributos01–06, Controle01–07 e Regimes01–12 completos. Apenas Infrações01 pendente; Finanças7/7 e Ética20/20 preservadas.|
|Penal Especial45|34/112 revisadas,24 distintas corrigidas em25 CAS; Estatuto do Desarmamento6/6 concluído, macro vazio aguardando decisão. Hash vivo `c2ccbb5f4edf3ad4b7f921f04494f9469ac78a5740263ad88780a74b98cc5f1b`; reconciliação112 revisões. Não usar fotografia inicial como estado vigente.|
|Falhas Netlify|Auditoria dos105 deploys retidos e34 logs de falha identificou quatro causas já corrigidas; não repetir deploys antigos. Ver `docs/AUDITORIA_FALHAS_NETLIFY_2026-11-28.md` no site. Histórico vermelho permanece histórico.|
|PRO Legis|91 normas novas importadas; recibo posterior confirma106 leis publicadas,107 versões publicadas e95.501 fragmentos preservados. Fluxo editorial removido conforme autorização expressa: importações novas publicam atomicamente, preservando autenticação/RLS/auditoria. Não reinstalar revisão editorial.|
|Rótulos técnicos Legis|Código00c0a5e publicado: omitidos rótulos como “Bloco3 da fonte oficial” na apresentação e contexto de notas; texto oficial, IDs, hashes e referências internas permanecem no banco. Não houve limpeza destrutiva do corpus.|

## Pendências e prioridade

1. Complemento06 encerrado no escopo dos dois achados. Preservada a exigência de noventena e corrigido seu fundamento constitucional; prazo do auxílio-gás qualificado conforme MP1.400/2026, sujeito a futura alteração legislativa. Fontes reconferidas em28/11: [Constituição](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm), [Lei15.348/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15348.htm), [MP1.400/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1400.htm).
2. Mediante autorização de novo lote, retomar Aduaneira9 seções pendentes (`regimes-aduaneiros`05–12 em lotes de até cinco seções e `infracoes-e-penalidades-aduaneiras`01); depois organizar Penal Especial84, Administração Pública e cinco disciplinas na fila, sempre até cinco seções por lote.
3. Vinte disciplinas vazias exigem decisão de cobertura/conteúdo; não são material revisado. Aceites de catálogo existentes não certificam edital integral.
4. PRO Legis:91 versões novas declaradas `coverage.kind=partial`; faltam mapeamentos OMC/Mercosul/OMA e atos procedimentais RFB/SECEX/BCB. Importação/publicação não comprovam integralidade do programa nem vigência individual de cada dispositivo. Não criar fila editorial para isso.
5. Risco técnico previamente registrado no Legis: dependências com achados de segurança no lockfile (Zod/Next). Não corrigido neste lote documental; não declarar auditoria de segurança encerrada.

## Verificações e limites desta conferência

- Conferidos Git/diffs e commits relevantes, 49 relatórios individuais existentes e cinco fotografias de disciplinas ainda na fila e recibos específicos das divergências03/04/07/15/40/45; preservada a modificação preexistente de `workflow_onda.py` e demais arquivos não rastreados.
- Confirmadas também as revisões atuais de315 seções de03/04/07/15 e112 de45 contra os snapshots posteriores/diário CAS existentes:427 IDs de revisão coincidentes. Os cinco relatórios individuais48–52 ainda não existem; suas fotografias e a fila são a evidência disponível.
- Censo atual somente de metadados ativos de tópicos/seções, com paginação ordenada; não foi refeita a revisão semântica de2.053 seções nem comparado o hash integral de todos os corpos. Dados pessoais não foram consultados.
- Reutilizadas verificações anteriores ainda válidas: nenhum código/material visual/schema/contrato alterado; lint, build e capturas globais não repetidos sem mudança que os justificasse.
- Netlify reconferido via API:proresumos pronto no commit067c7d9 (deploy6b0b6801060d0fef6ccb44fa); Legis pronto em00c0a5e; gateway pronto em164fc7c. Push documental posterior não equivale a novo deploy de código.
- Checkpoint JSON enumera54 disciplinas, contagens atuais, limites e hashes dos relatórios ou fotografias; recibo `conferencia.json` preserva horário UTC da leitura e deploys. Git é checkpoint documental, banco é publicação de conteúdo; ambos registrados separadamente.

## Retomada

“Revise somente Estatuto do Desarmamento 01–04 (`lei-10-826-03-estatuto-do-desarmamento-sec-01` a `04`), conforme relatório 45 e diagnóstico de 01/12/2026. Preserve Legislação Aduaneira em 31/31 (incluindo `f044634f-858b-434f-9979-ca10f657b66d`), as 28 seções já lidas/publicadas e as demais 80 seções pendentes de Penal Especial, publique com CAS, reconcilie e pare.”

## Conferência independente do complemento06, fechamento do Tópico3 e publicação de Regimes01–04 — 28–29/11/2026

Leitura direta confirmou igualdade integral do complemento06 com produção (revisão `f087ac35-a1d4-4862-967a-e1f889ea2fc6`, hash `6c6851044aeac85e2f20e22f065da0664c7e3f9be35af5daa57b92a26ed0ad55`); foram revisadas, publicadas com CAS e reconciliadas as sete seções do Tópico3 (`controle-aduaneiro-de-mercadorias`01–04 em `210e3e8`/`88c3ecf` e05–07 em `115b847`/`7f3d2a8`) e, em29/11, as quatro primeiras seções do Tópico4 (`regimes-aduaneiros`01–04 em `regimes-01-04-20261129-v1`, `full_discipline_sha256 = f3bb817193edfa30da6691ed7a0bd2c1b4a5eedbcc3c77f9060a198a3cb5c100`). O marco geral permanece26/23/5. Este trecho registra o estado histórico daquele fechamento; a atualização vigente de29/11 registra30/31, Regimes01–12 completos e apenas Infrações01 pendente.

## Atualização final — Legislação Aduaneira — 01/12/2026

A seção Infrações e Penalidades Aduaneiras 01 foi publicada no banco com CAS e reconciliada. Cobertura editorial da disciplina: 31/31; Regimes 12/12. A pendência visual foi resolvida e o aceite integral da versão revisada do catálogo foi registrado. As duas tabelas existiram apenas na proposta intermediária; as informações comparativas estão preservadas na prosa. O MarkdownViewer real passou com fixture de duas tabelas, integridade de células, rolagem horizontal interna no celular e zero overflow da página nas 24 combinações exigidas. O overflow anterior vinha de um parágrafo com sequência sem espaços de barras, corrigido por formatação. Finanças Públicas (7/7), Ética (20/20), 30 seções externas e vínculos foram preservados. Regimes 01–12 não foram reaplicados. Totais: 27 aceitas, 22 parciais e 5 na fila. Conteúdo publicado no banco; nenhum código da aplicação foi alterado. O push documental b377e79 acionou deploy automático Netlify de produção 6b0e47ccb94c39c27fb7feec, concluído ready em 01/12/2026 às 04:08:19 UTC; distinto da publicação no banco. A seção foi encerrada e não se iniciou outra revisão.


## Fechamento visual — Legislação Aduaneira — 01/12/2026

A revisão da disciplina permanece fechada em 31/31 seções. A proposta intermediária de tabelas não correspondia ao conteúdo publicado nem ao texto original; comparação e limites seguem explicados na prosa. O componente MarkdownViewer foi validado com duas tabelas em fixture, células comparadas integralmente e rolagem interna móvel de 233 px, sem cortes fora do wrapper ou overflow da página. A correção textual de formatação foi publicada em `infracoes-e-penalidades-aduaneiras-sec-01`, revisão `f044634f-858b-434f-9979-ca10f657b66d`, reconciliada sob manifesto `d05af79a06b6ad1a8ce61e07d498cfb82a25cf2f54663ae45ba47cc19cdf2261`. A matriz visual teve 24/24 casos aprovados (três temas, 375/1200 px, publicado e fixtures); fontes jurídicas conferidas em 30/11/2026 não foram reaplicadas pois o delta não alterou proposições. Estado geral: 27 aceitas, 22 parciais, 5 na fila. Publicação no banco; nenhum código da aplicação foi alterado. O push documental b377e79 acionou separadamente o deploy automático Netlify 6b0e47ccb94c39c27fb7feec, concluído ready em produção.
