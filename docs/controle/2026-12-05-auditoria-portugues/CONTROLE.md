# Auditoria de Português

Início: 05/12/2026. Base do site: bdc5ed0.

## Critérios de aceite

- [x] Auditar os componentes das 37 seções de origem e os quatro tópicos vazios. Ver o relatório de auditoria.
- [x] Subdividir trechos longos por assunto, conservar IDs de origem e validar os arquivos com o importador existente. Dez arquivos, 57 seções, 37 identidades preservadas.
- [x] Conferir interface e funções no navegador. Dez tópicos em produção e 342 renderizações do pacote no ensaio local.
- [x] Preparar pacote e registro para envio a main e confirmar os campos da planilha.
- [!] Atualização do catálogo pendente. O importador administrativo não recebeu a configuração autorizada do ambiente de destino.

## Mapa e checklist

Fonte: C:/PRO/revisoes-resumos/51-portugues.snapshot.json e preimagem/delta/recibo de 02/12. Destino: docs/revisoes-resumos/51-portugues-20261205. Importação pelo script content-admin.mjs.

| Tópico | Seções de origem | Estado |
|---|---:|---|
| consideracoes-iniciais | 1 | [x] Título ajustado e pacote validado |
| fonetica | 4 | [x] Acentuação, hiato, hífen e mapa validados |
| morfologia | 10 | [x] 15 seções no pacote |
| sintaxe | 11 | [x] 13 seções no pacote |
| outros-topicos | 3 | [x] 4 seções no pacote |
| redacao-oficial | 8 | [x] 10 seções no pacote |
| compreensao-e-interpretacao-de-textos | 0 | [x] 3 seções no pacote |
| ortografia-e-acentuacao-grafica | 0 | [x] 3 seções no pacote |
| semantica-e-significacao-das-palavras | 0 | [x] 2 seções no pacote |
| tipologia-textual-e-generos-discursivos | 0 | [x] 2 seções no pacote |

## Decisões registradas

- Preservar identidades e ordem relativa das seções originais. Criar identificadores próprios para as unidades novas.
- Preservar cartões existentes durante a importação e registrar as propostas editoriais de cartões em arquivo próprio, pois o importador exige procedência verificável.
- Validar notas e progresso sem gravar dados na conta pessoal.

## Pendências e bloqueios

- [!] Importar o pacote e verificar as 57 seções no catálogo. A CLI confirmou ausência de configuração administrativa. Usar as instruções do relatório a partir do ambiente autorizado.
- [!] Confirmar a procedência dos cartões e revisar a operação por teclado no componente vigente. A prévia confirmou o uso com mouse.
- [!] Build e checagem global de tipos esbarraram, respectivamente, em restrição de escrita na pasta de compilação e arquivo gerado por uma rota antiga.

## Próxima ação

No ambiente autorizado, exportar o conteúdo atual, simular os dez arquivos por tópico e aplicar com preservação de cartões após conferir o impacto.
