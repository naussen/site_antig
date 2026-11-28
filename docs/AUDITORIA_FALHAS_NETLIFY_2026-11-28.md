# Revisão das falhas históricas do Netlify — 28/11/2026

Censo dos **105 deploys disponíveis** nos três projetos: 96 no proresumos (33 falhas), oito no pro-legis-mvp (uma falha) e um no gateway proconcursos (zero falhas). Foram recuperados e examinados os **34 logs de falha**, todos com marcadores de início e encerramento do build. Nenhum caso ausente ou sem classificação.

O histórico disponível começa em 19/08/2026 no proresumos, 13/09/2026 no Legis e 04/02/2026 no gateway. Não certifica registros que a plataforma tenha removido. Não é censo de GitHub Actions nem auditoria geral de segurança. Os logs identificam o bloqueio observado em cada versão; não se reconstruíram commits antigos para descobrir eventuais falhas posteriores nesses mesmos códigos.

## Causas e decisões

| Causa | Ocorrências | Correção incorporada | Evidência atual |
|---|---:|---|---|
| CommonJS nos utilitários arquivados | 28 | `9bd15e3` | ESLint dirigido aprovado; pipeline remoto atual aprovado. |
| Importação antecipada de PyMuPDF no runner sem PDF | 4 | `baab87a` | fitz carregado no processamento real; integração local com PDF aprovada sem skip. |
| Teste de sincronização de URL esperava função antiga | 1 | `603d5db` | Três testes atuais de filtros/revisão aprovados; params.set, pushState e popstate preservados. |
| Teste de largura não abrangia leitor sem artigos | 1 | `f48b416` | Onze testes dirigidos aprovados; versão posterior publicada. |

As quatro causas já estão resolvidas no código vigente e incorporadas aos deploys ativos. **Nenhuma correção adicional de runtime foi necessária nesta unidade.** Não reexecutar deploys de commits antigos nem reaplicar migrations/conteúdo: a correção vigente é conferida separadamente dos registros históricos de falha.

## Verificações e limites

- Logs completos por ocorrência, agrupados pelas quatro causas. O JSON adjacente registra os 34 IDs, datas, commits, hash do log, estado de transporte e presença dos marcadores de início/fim. Algumas conexões websocket encerraram com erro após transmitir o log completo; a completude foi conferida pelo conteúdo, não presumida pelo fechamento da conexão.
- Testes dirigidos de filtros/revisão e TJSP: quatro aprovados, zero falhas e zero skips. O TJSP processou efetivamente o PDF local e validou 96 itens prontos/100 registros no manifesto.
- Testes dirigidos Legis: 11 aprovados, zero falhas.
- ESLint dos quatro utilitários arquivados: zero erros.
- Pipeline remoto já aprovado do mesmo código de aplicação reutilizado: lint, tipos, 292 testes aprovados/dois pulados e build. Não repetido workflow global sem mudança ou dúvida concreta que o exigisse.
- O teste TJSP é integração local dependente de Python/PyMuPDF/PDF; runner sem PDF registra skip explícito. Esse skip não certifica processamento de PDF no runner; a execução local foi comprovada separadamente. Os 13 avisos antigos de lint permanecem registrados.
- Nenhuma edição de aplicação, dependência, credencial ou banco. Alterações preexistentes dos checkouts principais e dos materiais preservadas.

## Publicações ativas conferidas

- **proresumos**: `6b0afac63fffcacd450406e0`, commit `9bd15e3`, `ready`, sem erro.
- **pro-legis-mvp**: `6b0af3d0f6ad47bff5ff8d77`, commit `0162bdf`, `ready`, sem erro.
- **proconcursos**: `6982a72da165f400089728b6`, commit `164fc7c`, `ready`, sem erro.

## Inventário das falhas examinadas

| Projeto | Deploy | Commit | Causa | Situação vigente |
|---|---|---|---|---|
| pro-legis-mvp | `6b0af3121ccd99ce5fadb65d` | `c75f79f` | legis-width-test | Resolvida por `f48b416` |
| proresumos | `6b0af1a6a1694ca356811785` | `2f2d982` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0a5d81330b5332fdd5eb2a` | `adc0504` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0a4e77b04fd22e336748ef` | `a86d80d` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0a4458c68fe8ae26b55165` | `a0da317` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b08e4ae07755012fe273cf3` | `46b9ea6` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b08d40fffc047db8bffbbc2` | `69d2aac` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b08c6b331a2c5175a882fff` | `c64b068` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b08c6685be2248b50395365` | `c73207f` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b08b974775e3593e14796dd` | `e419a15` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b084affb5cb97e8f12b3f07` | `a1e9930` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b08476e363404f7430d5a49` | `e0e46f3` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b079fb7f417d6b4a841d67a` | `5053cf3` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b079b1ab359eacafb1aa531` | `5a9021c` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b078bdb3d3c74ac9cffd28a` | `d788d6c` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b078859e107d47d0146a598` | `7a1c4df` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0781da83581cf03e7197d4` | `8de7750` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b077e9709e478bebf626a7c` | `f035b73` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b077a11bb059eadc129239d` | `a42b0ef` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0775848384bf6f053aef72` | `6696af7` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b07726294bd1da71c4c0ea1` | `a497a71` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0703e38d899cc6c26b1413` | `f4d72af` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b06fc87c6a9008e4b62f9ed` | `dfaf016` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b06f2bc7df8877e3ba1ef94` | `5f59541` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b06f16ec2d49e0cd734bff5` | `cc3ecd4` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b06edb0e951e361d4630772` | `7451833` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b06e24a1904d39a41e5e996` | `6709a49` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b06e15086b8a3b39c004a37` | `57db729` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b0645b44a4ba3a7a718ca5c` | `4510b7b` | commonjs | Resolvida por `9bd15e3` |
| proresumos | `6b01119d2ff0ba17e2b9ecb7` | `005197e` | questions-url-test | Resolvida por `603d5db` |
| proresumos | `6af285276f65302f2e59057b` | `779982e` | tjsp-pymupdf | Resolvida por `baab87a` |
| proresumos | `6ae8f83f5be23e21cd60d0a9` | `5154ba2` | tjsp-pymupdf | Resolvida por `baab87a` |
| proresumos | `6ae7a3513fba2926ab452435` | `f6febbd` | tjsp-pymupdf | Resolvida por `baab87a` |
| proresumos | `6ae79929a4266c28296e4af5` | `1d240f3` | tjsp-pymupdf | Resolvida por `baab87a` |

## Passagem ao Antigravity

O prompt em `PROMPT_ANTIGRAVITY_REVISAO_MATERIAIS_2026-11-28.md` delimita o próximo lote do relatório 40: Tributos Incidentes no Comércio Exterior 05–06. O checkpoint de referência registra 9/31 seções revisadas/publicadas/reconciliadas e 22 pendentes. Esse estado deve ser conferido novamente no banco pelo executor, antes da escrita. Esta auditoria não iniciou a revisão nem a aplicação desse lote.

Logs brutos preservados em `tmp/historico-deploy-20261128/` no checkout da auditoria. A documentação versionada contém apenas metadados técnicos, hashes e decisões, sem credenciais. Registros antigos vermelhos permanecem no histórico; os três projetos ativos estão publicados.
