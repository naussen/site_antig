# Controle de Contabilidade Pública

Início em 06/12/2026. Base local 84874f8.

## Critérios e checklist

- [x] Confirmados cinco tópicos e zero seções no site autenticado.
- [x] Conceitos, Campo de Atuação e Regimes Contábeis. Cinco seções validadas.
- [x] Demonstrações Contábeis Aplicadas ao Setor Público. Oito seções validadas.
- [x] Patrimônio Público e Variações Patrimoniais. Cinco seções validadas.
- [x] Plano de Contas Aplicado ao Setor Público. Seis seções validadas.
- [x] SIAFI e Execução Orçamentária da Despesa e Receita. Seis seções validadas.
- [x] Validar fontes, estrutura e identidade dos tópicos. 180 verificações no Chrome, 49 testes de conteúdo e três de autenticação aprovados.
- [x] Registrar teste no site, limitações e instruções de importação. Ver [auditoria](../../revisoes-resumos/13-contabilidade-publica-20261206/AUDITORIA.md).
- [x] Preparar o pacote validado e identificar os campos existentes da linha 13 no CSV.
- [!] Importar no catálogo. A simulação administrativa foi bloqueada pela ausência da configuração autorizada do destino.

## Mapa

- Inventário inicial: C:/PRO/revisoes-resumos/13-contabilidade-publica.snapshot.json (cinco tópicos, zero seções no levantamento).
- Arquivos do pacote: docs/revisoes-resumos/13-contabilidade-publica-20261206/topicos.
- Importação: scripts/content-admin.mjs. Simular antes de escrever. Comparar com o catálogo para conservar o que já existir.
- Fonte primária: CFC, Tesouro Nacional e Planalto.

## Próxima ação

Em ambiente administrativo autorizado, comparar com a exportação atual, simular os cinco arquivos por tópico e aplicar os que passarem na simulação. Conferir as 30 seções no leitor autenticado.
