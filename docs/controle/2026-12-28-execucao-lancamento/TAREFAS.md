# Plano de implementação e prompts de lançamento

**Comece pela tarefa 01.** Ela fixa o que o aluno consegue abrir e fornece a base comum para editorial, engenharia e financeiro. O [diagnóstico de origem](../2026-12-28-preparacao-lancamento/PLANO.md) registra o estado observado em 28/12/2026. As tarefas abaixo exigem evidências da versão em execução.

## Como executar

Copie o bloco da tarefa para um novo chat com acesso ao projeto. O bloco identifica a entrega e os pré-requisitos. Guarde o relatório da tarefa no diretório indicado, com versão, data e resultado. Quem recebe a tarefa seguinte deve conseguir localizar a evidência e repetir a conferência.

| Ordem | Tarefa | Responsável | Depende de |
|---|---|---|---|
| 01 | [Inventariar a versão disponível ao aluno](#t01) | Produto e operação | — |
| 02 | [Fechar Resumos e flashcards](#t02) | Editorial de Resumos | 01 |
| 03 | [Fechar Questões e comentários](#t03) | Editorial de Questões | 01 |
| 04 | [Auditar a primeira norma elegível](#t04) | Editorial jurídico do Legis | 01 |
| 05 | [Comprovar permissões editoriais e versões implantadas](#t05) | Engenharia Site e Legis e responsável pelo banco | 01 |
| 06 | [Preservar anotações entre versões da lei](#t06) | Engenharia Legis e banco | 01 |
| 07 | [Homologar o Legis e fechar a oferta](#t07) | Produto, editorial e direção | 02, 03; para incluir Legis, também 04, 05 e 06 |
| 08 | [Ensaiar cobrança e liberação do acesso](#t08) | Engenharia de pagamentos e financeiro | 01; usar oferta fechada de 07 para aceite final |
| 09 | [Restaurar a plataforma em ambiente isolado](#t09) | Operação e responsável pelo banco | 01 |
| 10 | [Validar a jornada integral do assinante](#t10) | Produto e testes | 07, 08 e 09 |
| 11 | [Medir capacidade e custo para 500 contas](#t11) | Engenharia e operação | 10 |
| 12 | [Corrigir o gargalo e aprovar a capacidade](#t12) | Engenharia Site/Legis e operação | 11 |
| 13 | [Preparar convites, alertas e interrupção de adesões](#t13) | Operação, suporte e direção | 07, 08, 09, 10 e 12 |
| 14 | [Conduzir o lote de até 25 contas](#t14) | Direção, operação e suporte | 13 |
| 15 | [Conduzir o lote de até 100 contas](#t15) | Direção, operação e suporte | 14 |
| 16 | [Conduzir o lote de até 250 contas](#t16) | Direção, operação e suporte | 15 |
| 17 | [Conduzir o lote de até 500 contas](#t17) | Direção, operação e suporte | 16 |

**Sequência de trabalho.** Depois do inventário, as tarefas 02 a 06, o ensaio financeiro inicial e a recuperação podem avançar em paralelo. A direção decide a composição da oferta em 07. Se optar por oferta reduzida, os bloqueios do Legis continuam registrados para sua futura inclusão. O resultado financeiro só recebe aceite final com a configuração comercial aprovada.

**Como registrar o resultado.** Use uma linha por caso com ambiente, versão, resultado esperado, resultado observado, evidência e responsável. Classifique como aprovado, falhou ou não verificado. Associe cada falha à correção e ao novo teste. Ao retomar uma tarefa, confira a validade do recibo anterior para evitar repetir uma importação, cobrança ou envio de convite. Decisões comerciais e ações de produção ficam com o responsável indicado.

**Condição para vender.** Exigir catálogo aprovado e disponível, permissões e acesso comprovados, recuperação ensaiada, jornadas aprovadas e capacidade medida. Uma oferta reduzida precisa de preço, termos e catálogo próprios aprovados antes de aparecer para o visitante. Um lote de 100 contas, por exemplo, representa um total acumulado de 100, com até 75 novas vagas depois de um primeiro lote completo de 25.

## Prompts para execução

<a id="t01"></a>

### 01 · Inventariar a versão disponível ao aluno

```text
Execute a tarefa 01 do plano de lançamento do PRO Concursos. Use como base o diagnóstico em Z:/PRO/site-main/docs/controle/2026-12-28-preparacao-lancamento/PLANO.md.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Monte o catálogo candidato de Resumos, Questões e Legis. Consulte a versão implantada de cada aplicação, o extrato autorizado de leitura e os recibos de publicação. Por item registre módulo, ID estável, disciplina, título, versão ou hash, fonte, data de conferência, endereço no leitor, evidência de publicação e estado editorial. Diferencie publicado conferido, publicado pendente, somente local e fora da oferta. Reconcilie totais por módulo e liste duplicados, itens vazios e vínculos sem destino. Entregue uma tabela reutilizável e o resumo das diferenças. Cada item anunciado precisa ser rastreável até a versão servida. Se faltar extrato atual, entregue a lista provisória e identifique precisamente as linhas sem prova.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T01.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t02"></a>

### 02 · Fechar Resumos e flashcards

```text
Execute a tarefa 02 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Cruze o inventário com os aceites por disciplina, inclusive Penal Especial, Administração Pública e Contabilidade Pública. Reaproveite as revisões da mesma versão. Para os 2.103 cartões auditados em dezembro, reconcilie os 1.947 aprovados, os 146 excluídos e os 10 pendentes com os cartões ativos. Examine as 54 cópias rejeitadas e as 18 seções que poderiam ficar vazias. Prepare correções locais por lote, preserve IDs e cartões válidos e simule a importação com o validador compartilhado. Entregue seleção de abertura, diferenças e recibo da simulação. Para material alterado, aceite comercial só após publicação autorizada e comparação no leitor, incluindo cartões C/E, tabelas e mapas.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T02.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t03"></a>

### 03 · Fechar Questões e comentários

```text
Execute a tarefa 03 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Use o extrato atual por ID de questão, situação e origem. Confronte o recibo de 25/10 e os lotes posteriores, incluindo a extração local de dezembro. Confira correspondência entre prova e gabarito, comentário, imagens de cálculo, duplicação, anulações, versão legal e autorização de uso. Preserve PDFs originais. Prepare correções rastreáveis e valide lotes completos. mantenha pendências identificadas fora da seleção. Entregue contagem deduplicada por disciplina e evidência de publicação. Aceite somente item com gabarito comprovado e endereço funcional no catálogo da abertura.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T03.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t04"></a>

### 04 · Auditar a primeira norma elegível

```text
Execute a tarefa 04 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Leia o parecer G/J de 27/12 em C:/PRO/revisao-legis-2026-12-27/RELATORIO-CONSOLIDADO-G-J.md e os controles posteriores. Escolha uma norma do catálogo candidato com utilidade para a oferta, fonte oficial integral e menor trabalho restante comprovado. Registre o motivo. Se escolher CF ou CTN, retome os marcos da revisão e reconcilie os trechos já conferidos com a versão atual. Confira 100% dos dispositivos, intercalados, anexos aplicáveis, vigência, ausências e revogações. Registre fonte oficial, data, versão, hashes e decisão por divergência. Prepare pacote local com texto oficial limpo e prática editorial separada. Entregue matriz de cobertura e parecer de elegibilidade. Dúvida material aberta impede o aceite da norma.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T04.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t05"></a>

### 05 · Comprovar permissões editoriais e versões implantadas

```text
Execute a tarefa 05 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Confronte versões publicadas e aprovadas, alertas de dependências e histórico do banco compartilhado, especialmente as migrações 035 e 055. Confira com os testes defensivos do projeto, em ambiente isolado, quais operações são permitidas para anônimo, aluno, importador, revisor e publicador humano com e sem segundo fator. Cubra as rotinas anteriores à 055. Importação automática deve gerar rascunho e publicação exigir pessoa autorizada, segundo fator AAL2 e registro de auditoria. Corrija discrepâncias localmente e prepare eventual migração na pasta canônica do site. Entregue matriz esperado/observado, versão testada e comprovante de configuração efetiva por ambiente. Falta de comprovação em produção mantém a escrita editorial bloqueada.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T05.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t06"></a>

### 06 · Preservar anotações entre versões da lei

```text
Execute a tarefa 06 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Reproduza a troca de versão com duas contas sintéticas e notas, destaques e progresso. Cubra dispositivo mantido, renumerado, dividido e suprimido. Para identidade inequívoca, preserve a continuidade. para relação ambígua, mantenha o original acessível na versão anterior, mostre a mudança e evite vinculação automática ao texto errado. Preserve law.slug, stable_key, hashes e autoria. Implemente a menor correção compatível com o histórico. Teste repetição, falha intermediária e acesso separado dos dois alunos. Entregue comparação antes/depois por caso e caminho para reencontrar cada registro. Aceite exige zero perda, duplicação ou exposição entre contas.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T06.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t07"></a>

### 07 · Homologar o Legis e fechar a oferta

```text
Execute a tarefa 07 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 02, 03; para incluir Legis, também 04, 05 e 06.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Consolide o catálogo com versão e evidência no leitor para cada item. Para a oferta com Legis, ensaie importar como rascunho, revisar e publicar a primeira norma em homologação com os perfis previstos. Compare texto e hashes, links entre módulos e histórico dos alunos. Separe o recibo de homologação do recibo da publicação humana autorizada. Se o Legis permanecer bloqueado, entregue à direção uma alternativa com módulos incluídos, limites, proposta de preço e termos. Só incorpore a alternativa após decisão comercial registrada. Alinhe página de venda, checkout, termos, navegação e entrega com a opção aprovada, preservando direitos já contratados e a assinatura compartilhada. Entregue catálogo fechado e diferenças a conferir após implantação. Sem oferta aprovada e comprovada, use o resultado apenas para testes.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T07.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t08"></a>

### 08 · Ensaiar cobrança e liberação do acesso

```text
Execute a tarefa 08 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01; usar oferta fechada de 07 para aceite final.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Para Mercado Pago e PayPal conforme habilitação, use os testes existentes e o ambiente de simulação de cada provedor. Exercite aprovação, recusa, abandono do retorno, aviso duplicado ou atrasado, renovação, cancelamento antes do fim do período, expiração, estorno e contestação. Compare valor, estado no provedor, estado no banco, período pago e acesso aos módulos. Repita avisos e reconciliação. Corrija diferenças, repita o caso e gere uma matriz por provedor, com zero duplicidade e zero acesso indevido. Registre separadamente o ensaio real de baixo valor exigido no roteiro operacional, que cabe ao titular autorizar e realizar antes da venda.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T08.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t09"></a>

### 09 · Restaurar a plataforma em ambiente isolado

```text
Execute a tarefa 09 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 01.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Siga docs/BACKUP_SUPABASE.md e docs/RUNBOOK_RECUPERACAO_AUTH_RTO.md do site. Confira retenção nativa, cópia externa, arquivos de imagens e recuperação por segundo responsável. Use destino local descartável e identificado, com mapa de dados sintéticos e dois alunos. Restaure banco e arquivos, autenticação, vínculos, assinatura, notas, imagens, destaques, tentativas, progresso e Planner. Entre como cada aluno, retome o estudo e confira isolamento. Meça idade do ponto restaurado e tempo do incidente até o retorno funcional. Metas: até 24 h de perda potencial, 4 h no cenário nativo ou 8 h na reconstrução integral. Declare qual cenário foi medido e quais etapas dependem do provedor. Entregue cronologia, contagens, divergências, correções e repetição do ensaio. Uma simulação parcial fica identificada como tal.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T09.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t10"></a>

### 10 · Validar a jornada integral do assinante

```text
Execute a tarefa 10 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 07, 08 e 09.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Na versão candidata da oferta aprovada, teste cadastro, login Google novo e recorrente, compra simulada, retorno, sessão expirada, saída, suporte, cancelamento e acesso até o fim do período. Em Resumos, grave nota com imagem, realce e progresso. Em Questões, filtre, responda e retome o histórico. No Legis incluído, abra versão integral e reencontre a anotação. Teste Planner, rotina e gamificação, interrupção de rede e retomada em outro dispositivo. Confira visitante, aluno A, aluno B e expirado. Use celular e computador nos temas claro, escuro e sépia. Corrija falhas e repita o roteiro afetado. Entregue matriz com esperado, observado e evidência anonimizada. Falha de acesso pago, cobrança, isolamento ou persistência bloqueia o piloto.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T10.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t11"></a>

### 11 · Medir capacidade e custo para 500 contas

```text
Execute a tarefa 11 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 10.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Prepare ambiente isolado equivalente, 500 contas sintéticas e acervo de tamanho representativo. Registre configuração, cotas, rede e versão. Aqueça e teste 25, 50 e 100 estudantes simultâneos por 30 min em cada nível, um pico concentrado e duas horas no patamar esperado. Distribua operações em 35% Resumos, 25% Questões, 20% Legis, 10% notas/progresso e 10% painel/Planner. para oferta reduzida, redistribua e documente. Meça isoladamente a maior lei, busca ampla, login simulado, imagens e período com rotinas de fundo. Use serviços externos simulados. Para cada jornada, registre tempo abaixo do qual terminam 95% das operações, erros, gravações, conexões, CPU, tráfego e margem. Metas: comuns até 2 s, lei extensa utilizável até 4 s, erros técnicos abaixo de 0,5%, zero perda confirmada e 30% de folga no recurso limitante. Projete custo mensal para 500 contas com premissas, cotas e cenário de pico. Se o compromisso for 500 simultâneos, acrescente testes a 250 e 500. Entregue resultados por patamar e limite demonstrado.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T11.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t12"></a>

### 12 · Corrigir o gargalo e aprovar a capacidade

```text
Execute a tarefa 12 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 11.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Parta do cenário medido que falhou ou apresentou menor folga. Rastreie a operação dominante, observando paginação de leis, filtros, consultas repetidas, imagens e gravações. Faça uma correção localizada, preserve isolamento e correção dos dados e repita com a mesma configuração, volume e versão de dados. Compare antes/depois, custos e efeito nas outras jornadas. Se todas as metas já passaram, valide a repetibilidade e registre a dispensa de mudança de código. Entregue maior patamar aprovado, margem, teto do piloto e limitações. Aumento de plano com custo vai para decisão do responsável.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T12.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t13"></a>

### 13 · Preparar convites, alertas e interrupção de adesões

```text
Execute a tarefa 13 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 07, 08, 09, 10 e 12.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Valide na versão implantada os caminhos essenciais, as provas de publicação, o recebimento dos alertas de backup, pagamento, indisponibilidade e perda de estudo, a reconciliação e a transação controlada feita pelo responsável para cada provedor habilitado. Configure ou corrija em homologação o controle de vagas por contas distintas e a pausa de novas admissões, inclusive quando dois convites forem aceitos juntos. Ensaie pausar convites e novos checkouts, preservar acesso já pago e processamento de avisos financeiros e retomar após correção. Entregue painel com métricas por lote, responsável de plantão, canal de suporte, lista consentida mantida em local autorizado e ata de decisão da direção. O envio externo e a abertura comercial cabem ao responsável autorizado.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T13.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t14"></a>

### 14 · Conduzir o lote de até 25 contas

```text
Execute a tarefa 14 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 13.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Use o aceite da tarefa anterior e o teto de capacidade aprovado. Prepare admissão de até 25 contas adicionais se o lote anterior estiver completo. desconte vagas já ocupadas e convites válidos em aberto para manter o máximo acumulado de 25 contas. O responsável autorizado faz a abertura e o envio à lista consentida. Registre início, quantidade efetivamente admitida e janela de observação de no mínimo 48 horas com um pico representativo. Confira acessos pagos por provedor, reconciliação, chamados, erros, persistência, tempo de resposta e margem de capacidade contra os limites aprovados. Diante de cobrança duplicada, exposição de dados, perda de estudo ou indisponibilidade de acesso pago, pause imediatamente novas adesões, mantenha atendimento e reconciliação, documente impacto e repita o caso após correção. Entregue decisão datada de avançar, manter ou recuar, com aceite humano. O próximo lote depende das 48 horas, do pico observado e da aprovação expressa da direção.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T14.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t15"></a>

### 15 · Conduzir o lote de até 100 contas

```text
Execute a tarefa 15 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 14.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Use o aceite da tarefa anterior e o teto de capacidade aprovado. Prepare admissão de até 75 contas adicionais se o lote anterior estiver completo. desconte vagas já ocupadas e convites válidos em aberto para manter o máximo acumulado de 100 contas. O responsável autorizado faz a abertura e o envio à lista consentida. Registre início, quantidade efetivamente admitida e janela de observação de no mínimo 48 horas com um pico representativo. Confira acessos pagos por provedor, reconciliação, chamados, erros, persistência, tempo de resposta e margem de capacidade contra os limites aprovados. Diante de cobrança duplicada, exposição de dados, perda de estudo ou indisponibilidade de acesso pago, pause imediatamente novas adesões, mantenha atendimento e reconciliação, documente impacto e repita o caso após correção. Entregue decisão datada de avançar, manter ou recuar, com aceite humano. O próximo lote depende das 48 horas, do pico observado e da aprovação expressa da direção.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T15.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t16"></a>

### 16 · Conduzir o lote de até 250 contas

```text
Execute a tarefa 16 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 15.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Use o aceite da tarefa anterior e o teto de capacidade aprovado. Prepare admissão de até 150 contas adicionais se o lote anterior estiver completo. desconte vagas já ocupadas e convites válidos em aberto para manter o máximo acumulado de 250 contas. O responsável autorizado faz a abertura e o envio à lista consentida. Registre início, quantidade efetivamente admitida e janela de observação de no mínimo 48 horas com um pico representativo. Confira acessos pagos por provedor, reconciliação, chamados, erros, persistência, tempo de resposta e margem de capacidade contra os limites aprovados. Diante de cobrança duplicada, exposição de dados, perda de estudo ou indisponibilidade de acesso pago, pause imediatamente novas adesões, mantenha atendimento e reconciliação, documente impacto e repita o caso após correção. Entregue decisão datada de avançar, manter ou recuar, com aceite humano. O próximo lote depende das 48 horas, do pico observado e da aprovação expressa da direção.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T16.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```

<a id="t17"></a>

### 17 · Conduzir o lote de até 500 contas

```text
Execute a tarefa 17 do plano de lançamento do PRO Concursos. Localize no diretório Z:/PRO/site-main/docs/controle/2026-12-28-execucao-lancamento as entregas anteriores. Dependências: 16.
Leia Z:/PRO/AGENTS.md e as regras do projeto afetado. Use a cópia main do site em Z:/PRO/site-main e, quando aplicável, o projeto Z:/PRO/legis. Preserve o trabalho existente. Use dados sintéticos nos ensaios. Reserve cobranças reais, publicação editorial, operações de banco remoto, gastos e convites reais ao responsável autorizado.

Use o aceite da tarefa anterior e o teto de capacidade aprovado. Prepare admissão de até 250 contas adicionais se o lote anterior estiver completo. desconte vagas já ocupadas e convites válidos em aberto para manter o máximo acumulado de 500 contas. O responsável autorizado faz a abertura e o envio à lista consentida. Registre início, quantidade efetivamente admitida e janela de observação de no mínimo 48 horas com um pico representativo. Confira acessos pagos por provedor, reconciliação, chamados, erros, persistência, tempo de resposta e margem de capacidade contra os limites aprovados. Diante de cobrança duplicada, exposição de dados, perda de estudo ou indisponibilidade de acesso pago, pause imediatamente novas adesões, mantenha atendimento e reconciliação, documente impacto e repita o caso após correção. Entregue decisão datada de avançar, manter ou recuar, com aceite humano. Ao fechar o piloto, acompanhe a primeira renovação mensal real por provedor com assinantes, compare cobranças e períodos de acesso e registre seu resultado quando ocorrer.

Registre o resultado em docs/controle/2026-12-28-execucao-lancamento/resultados/T17.md no site. Identifique versões, datas, evidências sem dados pessoais, correções, testes e pendências. Diferencie resultado observado de ação humana pendente. Siga as verificações e as regras de commit do projeto alterado.
```
