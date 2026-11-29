# Progresso geral — conferência de 28/11/2026

## Resultado comprovado

**PRO Resumos:26/54 disciplinas com aceite da versão do catálogo (48,1%),23 parciais e5 na fila.** O percentual mede disciplinas com aceite registrado; não mede cobertura de edital nem qualidade integral de todos os materiais. Consulta administrativa somente leitura confirmou543 tópicos ativos e2.053 seções em54 disciplinas. Vinte disciplinas continuam sem seções ativas.

| Grupo | Situação e limite |
|---|---|
|26 aceitas|01,02,03,06,07,09,11,12,15,17–23,25–28,30,34–36,39,47. Aceites individuais preservados para suas fotografias/escopos.|
|23 parciais|20 disciplinas sem seções,04 Administração Pública,40 Legislação Aduaneira e45 Legislação Penal Especial.|
|5 na fila|48 Matemática(2 seções),49 Matemática Financeira(2),50 Microeconomia(27),51 Português(37),52 Raciocínio Lógico(6):74 seções existentes. A adição de Português em dry-run continua proposta, não publicação.|

## Divergências corrigidas nos controles

- **03,07 e15:** fila/plano ainda parciais, mas relatórios e recibo `cobertura-macros-20261123/reconciliacao.json` já registravam aceite do catálogo. Incorporados os aceites existentes, sem novo aceite jurídico ou reaplicação. Populações atuais56,31 e185 seções coincidem com os recibos. Macros vazios redundantes de07/15 não geram resumo duplicado.
- **04:** substituída indicação genérica de tópicos vazios por lacunas especializadas efetivas: JMU, RISTM e CONAB.43 seções e três introduções já publicadas não esgotam os programas normativos.
- **45:** corrigido status de não iniciada para parcial. Relatório, registro-leitura-28, diários CAS e reconciliação apoio comprovam28/112 lidas,18 seções distintas corrigidas em19 operações; restam84 para leitura e decisão de seis macros. Não confundir19 operações com19 seções distintas.
- **40:**11/31 publicadas/reconciliadas continuam válidas como estado de aplicação; restam20 inéditas nesta revisão. Os dois achados dirigidos da seção06 foram sanados pelo complemento publicado em28/11 (editorial d4e77b6; site067c7d9). Conferência independente confirmou proposta, revisão e preservações. Próximo recorte reservado: Controle Aduaneiro01–04, não iniciado.

## Correções publicadas e fases de execução

| Frente | Evidência e estado |
|---|---|
|ARM/AFO|Aceites23/11 e116/116 refutações tratadas;84 seções reconciliadas. Não reaplicar.|
|Ondas1–6|Recibos das ondas e relatórios individuais sustentam os aceites; Tributário23 tópicos/327 seções e Penal7/108 incorporam adições. Algumas validações visuais históricas foram amostrais, não censo visual.|
|Onda7 aceita|Estatística11/11; Informática55/55; Macroeconomia20/20; Ética20/20; Finanças7/7. Aceites e conciliações cadastrais preservados.|
|Aduaneira40|Jurisdição01–05 e Tributos01–06 aplicadas com CAS; parecer1aeef64 confirmou05–06 e preservação das demais29, Finanças e Ética. Achados `ADU-06-CF-NOVENTENA` e `ADU-06-GAS-VIGENCIA` resolvidos no complemento d4e77b6/067c7d9; nova revisão f087ac35-a1d4-4862-967a-e1f889ea2fc6. Publicação confirmada independentemente, sem reaplicação.|
|Penal Especial45|Pacotes lei8137, BTN, segurança e apoio já aplicados; último manifesto `1a55c99a1a26768c85a3400fca9e754d9766399624e245b08db09bccbfff987c`, reconciliação112 revisões. Não usar fotografia inicial como estado vigente.|
|Falhas Netlify|Auditoria dos105 deploys retidos e34 logs de falha identificou quatro causas já corrigidas; não repetir deploys antigos. Ver `docs/AUDITORIA_FALHAS_NETLIFY_2026-11-28.md` no site. Histórico vermelho permanece histórico.|
|PRO Legis|91 normas novas importadas; recibo posterior confirma106 leis publicadas,107 versões publicadas e95.501 fragmentos preservados. Fluxo editorial removido conforme autorização expressa: importações novas publicam atomicamente, preservando autenticação/RLS/auditoria. Não reinstalar revisão editorial.|
|Rótulos técnicos Legis|Código00c0a5e publicado: omitidos rótulos como “Bloco3 da fonte oficial” na apresentação e contexto de notas; texto oficial, IDs, hashes e referências internas permanecem no banco. Não houve limpeza destrutiva do corpus.|

## Pendências e prioridade

1. Complemento06 encerrado no escopo dos dois achados. Preservada a exigência de noventena e corrigido seu fundamento constitucional; prazo do auxílio-gás qualificado conforme MP1.400/2026, sujeito a futura alteração legislativa. Fontes reconferidas em28/11: [Constituição](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm), [Lei15.348/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15348.htm), [MP1.400/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1400.htm).
2. Mediante autorização de novo lote, retomar Aduaneira20 seções pendentes; depois organizar Penal Especial84, Administração Pública e cinco disciplinas na fila, sempre até cinco seções por lote.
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

“Revise somente Controle Aduaneiro de Mercadorias01–04, conforme relatório40. Preserve os lotes publicados e o complemento06; publique com CAS, reconcilie e pare.”

## Conferência independente do complemento06 — 28/11/2026

Leitura direta confirmou igualdade integral da proposta normalizada com produção, revisão f087ac35-a1d4-4862-967a-e1f889ea2fc6 e hash6c6851044aeac85e2f20e22f065da0664c7e3f9be35af5daa57b92a26ed0ad55. Outras30 seções iguais à pré-imagem; Finanças7 e Ética20 iguais às matrizes aceitas. Deploy067c7d9 ativo/ready. Recibos de seis combinações visuais reutilizados; não houve nova execução visual ou escrita no banco. O marco geral permanece26/23/5 e Aduaneira11/31;20 seções ainda pendentes.
