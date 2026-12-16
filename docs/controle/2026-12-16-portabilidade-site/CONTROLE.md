# Controle da portabilidade do site

Início em 16/12/2026. Base `dc8d628` da `main`. Checkout de trabalho em `C:/PRO/site-portabilidade`.

Objetivo: operar o site e o fluxo editorial em qualquer PC. A verificação cobre a aplicação, o conteúdo e a operação local.

| Item | Estado | Evidência |
| --- | --- | --- |
| Preservar e diagnosticar o checkout em Z: | [x] | Ramo de documentação com alterações locais. A verificação partiu de clone novo da main remota. |
| Inventariar rotas, módulos, integrações e repositórios | [x] | Mapa em `docs/GUIA_GITHUB_NOVO_PC.md`, conferido com as rotas, dependências e scripts de cada fluxo. |
| Corrigir caminhos e configurações operacionais | [x] | Backup, campanha PDF de Questões, URL de retorno e seed local do Supabase, Node no workflow visual. |
| Corrigir os caminhos do pipeline de conteúdo | [x] | `C:/site_conteudo/pipeline.config.json` aponta para Z: e os validadores foram carregados. Cópia descartável em caminho com espaços validou um par Markdown/JSON por caminhos relativos. |
| Preparar guia para GitHub e conteúdo | [x] | Guia com links relativos verificados e entrada no README. |
| Instalar e verificar o clone | [x] | `npm ci`, build, lint e tipos aprovados. 290 testes Node aprovados, 4 integrações remotas omitidas pelo runner. |
| Verificar módulos e scripts | [x] | 21 testes visual e funcional do Playwright, 9 Python, 6 do pipeline, 122 do Legis. Seis construtores locais consumiram os PDFs disponíveis. Lote versionado com 100 questões validado. |
| Conferir navegação pública e proteção sem sessão | [x] | Sete rotas públicas servidas, sete privadas redirecionadas e tela de login administrativo conferida. |
| Confirmar operações com contas e infraestrutura reais | [!] | Docker e Supabase de teste não disponíveis neste ambiente. Google, assinatura sandbox, RLS de ponta a ponta e backup agendado dependem desses serviços ou do acesso ao Agendador. |
| Verificar metadados Git de conteúdo | [!] | Git não reconheceu `C:/site_conteudo` como checkout nesta sessão. Correções locais verificadas, sem destino remoto verificado para o pipeline. |
| Revisar entrega para publicação na main | [x] | `REVISAO_EXTERNA.md` e `git diff --check`. |

O site em Z: estava em um ramo de trabalho com alterações. Foi preservado. Os scripts de correções editoriais datadas são registros históricos que dependem dos arquivos daquela campanha. O fluxo regular usa parâmetros da CLI ou o pipeline.

Próxima ação: usar o guia para instalar ou atualizar uma cópia limpa, conferir os serviços de teste disponíveis e reconfigurar o backup somente na estação designada.
