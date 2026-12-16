# Trabalhar no PRO Concursos em outro computador

## 1. Baixar os projetos do GitHub

Instale Git e a versão mais recente do Node.js 22.x, usada nos testes do GitHub. Use uma pasta com permissão de escrita. No Windows ela pode ser `Z:/PRO` ou qualquer pasta local. Os comandos também funcionam no terminal do macOS e Linux.

```sh
git clone --branch main https://github.com/naussen/site_antig.git site
cd site
npm ci
```

No GitHub Desktop, entre na sua conta, escolha **File → Clone repository → URL**, cole a URL do repositório e escolha uma pasta nova. Abra o terminal nessa pasta para executar `npm ci`. Para atualizar uma cópia existente em `main`, confira `git status` e use `git pull --ff-only` com o diretório de trabalho limpo. Em caso de alterações locais, preserve-as antes de trocar de ramo ou atualizar.

O GitHub entrega o código, os arquivos estáticos de `public/`, os materiais já versionados, as migrações do banco e os testes. O catálogo publicado, as contas, notas, imagens privadas, progresso e assinaturas ficam no Supabase. Os arquivos de edição de `site_conteudo`, PDFs originais e credenciais são obtidos pelos canais autorizados de cada projeto.

| Projeto | Obtenção e finalidade |
| --- | --- |
| PRO Resumos | [site_antig](https://github.com/naussen/site_antig), aplicação principal e histórico canônico do banco compartilhado. |
| PRO Legis | [pro-legis](https://github.com/naussen/pro-legis), aplicação separada para leitura e revisão de legislação. Solicite acesso pelo GitHub se o repositório não aparecer na conta. |
| PYGEM e LEIAUT | [PYGEM](https://github.com/naussen/PYGEM) reescreve o Markdown, [LEIAUT](https://github.com/naussen/leiaut) converte o material em JSON para o site. Clone em pastas vizinhas se for rodar o pipeline. Instale as dependências de cada projeto com o comando indicado no respectivo README. |
| Conteúdo, Tesoura MD, PYGEM2, Divisor e QPYGEM | Use a cópia autorizada de cada ferramenta ou acervo quando precisar do fluxo correspondente. Nesta máquina, `site_conteudo` fica em `C:/site_conteudo`, Tesoura MD e QPYGEM ficam em `Z:/PRO`, e as referências de PYGEM2 e Divisor são `C:/PYGEM2` e `C:/Divisor`. Confira o README de cada cópia. |

## 2. Rodar e testar o site

Para testar páginas com dados, use um Supabase de desenvolvimento ou uma instância local em Docker. No segundo caso, já na pasta `site`, inicie o Docker e rode `npx supabase start`. A primeira inicialização aplica `supabase/migrations/` e cria o schema. Consulte `npx supabase status` no seu terminal para obter a URL e a chave pública da instância. [Guia da CLI do Supabase](https://supabase.com/docs/guides/local-development/cli/getting-started)

Configure no seu ambiente local, por exemplo em `.env.local` na raiz do clone. Use os nomes exatos e os valores da **mesma instância de teste**.

| Quando usar | Variáveis |
| --- | --- |
| Navegação e sessão | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Use a chave pública `publishable` ou `anon` da instância na segunda variável. |
| CLI de importação e backup | `SUPABASE_SERVICE_ROLE_KEY` da instância apropriada, disponível apenas ao servidor ou à CLI administrativa. |
| API administrativa de Resumos | `CONTENT_ADMIN_TOKEN` independente, além da chave de servidor. |
| Pagamentos e tarefas operacionais | Configure sandbox e webhooks conforme [Pagamentos](PAGAMENTOS.md) e [Operação](OPERACAO_LANCAMENTO.md). |
| PRO Legis | As duas variáveis públicas do Supabase compartilhado e `NEXT_PUBLIC_SITE_URL=http://localhost:3001` se usar essa porta local. |

Para login real, habilite o provedor Google no Supabase de teste. Cadastre o retorno `http://localhost:3000/resumos/auth/callback` nesse Supabase e o callback do próprio Supabase no Google. Se configurar o provedor na CLI local, siga a configuração local do guia oficial. O administrador exige uma identidade autorizada e TOTP, o segundo fator por aplicativo. [Autenticação do projeto](AUTENTICACAO_PRODUCAO.md) · [Google OAuth no Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)

```sh
npm run dev -- --hostname 127.0.0.1
```

Abra [http://localhost:3000/resumos](http://localhost:3000/resumos). Para conferir a instalação sem banco conectado, use `npm run verify:deploy` e `npm run build -- --webpack`. Com Chrome instalado, rode `npm run test:visual` com o ambiente de teste do Playwright. As imagens de referência são de Windows.

O Legis roda em outro terminal. Na pasta do Legis, rode `npm ci` e `npm run dev -- --hostname 127.0.0.1 --port 3001`. Abra [http://localhost:3001/legis](http://localhost:3001/legis). Cadastre `http://localhost:3001/legis/auth/callback` para login. Use a mesma instância Supabase para os dois aplicativos. Em desenvolvimento, acesse cada aplicação diretamente na sua porta. O encaminhamento entre zonas e a página raiz do domínio são configurados no Netlify. [Guia de gateway](GATEWAY_PRODUCAO.md)

## 3. Conferir cada módulo

As rotas de Resumos abaixo começam com `/resumos` no endereço do navegador.

| Módulo | Onde trabalhar e o que conferir |
| --- | --- |
| Página inicial, amostra e páginas institucionais | `src/app/` e `src/components/landing/`. Abra a página inicial, `/amostra`, guias, metodologia, correções, suporte e privacidade. |
| Login, conta e configurações | `/login`, `/dashboard/conta`, `/dashboard/configuracoes`. Entre com Google de teste e confirme que uma janela anônima vai para o login ao abrir o painel. |
| Catálogo e leitor de resumos | `/dashboard` e `/<id-do-topico>` com conteúdo de teste. Confira Markdown, Mermaid, flashcards, mnemônicos, callouts, sumário e navegação em desktop e celular, nos três temas. |
| Notas, imagens, progresso e marca-texto | Leia um tópico, salve uma nota em `/dashboard/notas` ou no leitor, insira uma imagem de teste, faça um realce e marque uma seção. Reabra com a mesma conta e confira a persistência e o isolamento com outra conta de teste. |
| Questões e caderno de erros | `/dashboard/questoes`. Confira filtros, alternativas, resolução comentada, caderno e histórico com um lote de teste. Fontes e lotes versionados ficam em `content/questions/`. |
| Planner, rotina e gamificação | `/dashboard/planner` e cartões do painel. Crie uma tarefa de estudo, registre uma sessão e confira a atividade semanal ao recarregar. |
| Assinaturas e pagamentos | `/dashboard/assinatura` e `src/app/api/payments/`. Use as contas de teste dos provedores e confira o retorno e a conciliação em sandbox. [Pagamentos](PAGAMENTOS.md) |
| Administração e lista de lançamento | `/admin`, APIs de importação e captura de interesse. Confira autorização administrativa, simulação de importação e formulário em ambiente de teste. [Administração de conteúdo](ADMINISTRACAO_CONTEUDO.md) · [Lista de lançamento](LISTA_LANCAMENTO.md) |
| PRO Legis | Catálogo, leitor, realces e painel editorial no repositório próprio. Confira a preparação em rascunho, revisão e publicação por conta humana com MFA em ambiente de teste. |
| Deploy, saúde e recuperação | `.github/workflows/`, `netlify.toml`, `netlify/edge-functions/` e `/api/health`. GitHub Actions roda os testes e gera o build. O Netlify recebe as variáveis pelo painel. Backups e restauração são operações independentes do clone. [Backup e recuperação](BACKUP_SUPABASE.md) |

## 4. Trabalhar no conteúdo

**Resumos.** Edite o Markdown em `site_conteudo/1md/<disciplina>`. Se usar Tesoura MD, divida pelos delimitadores `@@` antes do processamento. O pipeline automatizado usa PYGEM e LEIAUT. Em `site_conteudo/pipeline.config.json`, ajuste `pygemProject`, `leiautProject` e `siteProject` para as pastas reais. Na instalação de `Z:/PRO`, apontam para `Z:/PRO/pygem`, `Z:/PRO/leiaut` e `Z:/PRO/site`. Em outro PC, podem ser caminhos absolutos ou relativos à pasta do pipeline, como `../site`. Use a mesma pasta de disciplina na entrada `1md` e na saída aprovada `4json_importar`. Em acervos antigos com nomes como `auditoria_processado`, use uma cópia de trabalho com a estrutura esperada e preserve o original.

Rode `npm run validate -- NOME_DA_DISCIPLINA` em `site_conteudo` para validar arquivos existentes sem chamar o Vertex AI. Uma execução completa do pipeline chama o Vertex AI, inclusive com `--local-only`. Para rever o lote contra o Supabase de teste, execute na pasta do site o comando abaixo com o caminho real da pasta. Confira os IDs e o relatório antes de publicar. Preserve os identificadores de tópicos e seções usados pelo site para manter vínculos com estudo e notas. [Importação de resumos](ADMINISTRACAO_CONTEUDO.md)

```sh
npm run content -- import-batch "../site_conteudo/4json_importar/NOME_DA_DISCIPLINA" --dry-run
```

**Questões.** Para validar um lote versionado sem escrever no banco:

```sh
npm run questions:admin -- validate --file "content/questions/batches/direito-administrativo-lote-100.json"
```

Para preparar questões a partir de PDFs, instale Python e os pacotes Python exigidos pelo fluxo escolhido. O preparo do site em `scripts/prepare-pdf-questions.py` usa Pillow. Os construtores da campanha de 30/10 usam PyMuPDF. Informe a pasta dos PDFs em `QUESTIONS_CAMPAIGN_PDF_DIR` ou coloque os arquivos originais em `questoes/novas_pdf_30-10` ao lado da pasta do site. Para a prova específica do TJSP, `TJSP_EXAM_PDF` aceita o caminho completo do PDF. Use `--help` para verificar as opções do preparador e confira a taxonomia e os itens retidos. [Modelo de dados de Questões](QUESTOES_MODELO_DADOS.md)

**Lei seca.** Prepare normas oficiais no PRO Legis de acordo com seu README, com fonte, versão e hashes. O QPYGEM extrai questões de PDF para preparar material de Lei Seca e gera um JSON próprio para revisão. O código atual de Resumos oferece `/api/import` para resumos. Use o fluxo editorial do Legis para normas oficiais.

## 5. Mudar de unidade ou trocar de PC

1. Clone o site e as ferramentas necessárias. Configure o ambiente de teste e rode a verificação antes de importar conteúdo.
2. Recupere fontes editoriais e PDFs por um canal autorizado. Confira os caminhos do pipeline e use `--dry-run` nos lotes de Resumos antes de qualquer publicação.
3. Se este PC for responsável pelo backup, abra [Backup e recuperação](BACKUP_SUPABASE.md) e reconfigure a tarefa agendada para a pasta atual e o destino externo autorizado. No Windows, ao mover o projeto, a tarefa gravada continua usando os caminhos da instalação anterior até ser reconfigurada.
4. Antes de enviar mudanças ao GitHub, confira `git status` e `git diff`. Inclua apenas arquivos do trabalho. Mantenha arquivos de ambiente, chaves, backups, dados de usuários e dependências instaladas fora do envio.
