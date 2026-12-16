# Revisão da portabilidade do PRO Concursos

## Escopo e evidências

- Mudança de pasta. Conferir os caminhos dos scripts em `scripts/`, a configuração de desenvolvimento em `supabase/config.toml` e a versão do Node no fluxo visual.
- Coerência entre módulos. Conferir a classificação de Matemática Financeira em `scripts/prepare-pdf-questions.py` perante o catálogo consolidado da migração 042. Os testes cobrem enunciado irrelevante, tópico consolidado e preferência por tópico específico.
- Portabilidade editorial. Conferir o [guia para outro PC](../../GUIA_GITHUB_NOVO_PC.md) e a configuração local de `C:/site_conteudo`. O pipeline ainda espera uma pasta com o mesmo nome de disciplina na entrada e saída e nomes de módulos correspondentes.
- Diff do site a partir da revisão `dc8d628`: `git diff dc8d628..HEAD` após o commit. Arquivos atingidos incluem README, changelog, guias de administração e backup, workflow visual, configuração local do Supabase e scripts de backup e Questões.
- Arquivos alterados no pipeline local: `C:/site_conteudo/pipeline.config.json`, `C:/site_conteudo/src/pipeline.mjs` e `C:/site_conteudo/README.md`.

## Verificação e limites

- O build e as verificações automáticas do site passaram. Lint registrou 13 avisos já existentes. O Playwright teve 21 testes aprovados com o servidor de desenvolvimento iniciado separadamente; a execução original executou os casos, mas travou no encerramento do servidor neste ambiente.
- Nove testes do preparador Python, seis do pipeline e 122 do checkout local do Legis passaram. Nenhuma operação de publicação, cobrança, migração remota ou processamento Vertex AI foi executada.
- Os quatro testes omitidos no Node exigem credenciais de uma instância de teste. Login Google/MFA, pagamentos, restauração e Agendador permanecem sem verificação ponta a ponta. O ambiente atual não tem Docker disponível, e consultar a tarefa agendada foi bloqueado pelo Windows.
- A auditoria npm passou no limite de gravidade do workflow de release. Foi reportada uma vulnerabilidade moderada em uma dependência indireta de `sharp`, fora do ajuste de portabilidade.
