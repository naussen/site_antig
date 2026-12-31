# Revisão das listas de configuração

- [x] Disciplinas compactas com rolagem própria, seleção por caixa ou rótulo e botões fora da lista.
- [x] Barra das leis e disciplinas com largura de 14 px no Chrome e contraste pelo tema.

Arquivos de aplicação em src/app/dashboard/configuracoes/page.tsx, src/app/dashboard/configuracoes/featured-laws-form.tsx e src/app/globals.css. Registro no CHANGELOG.md. Conferir com `git diff 9713009..HEAD`.

Escolhida altura de 40% da tela, entre 12 e 20 rem. Sem alteração nas regras de gravação ou no limite de leis. Chrome com dados fictícios, 35 disciplinas e 30 leis, 360 e 1366 px nos três temas. Verificados rolagem até o fim, ausência de excesso horizontal, persistência da seleção de disciplinas após recarga e preservação das leis selecionadas durante busca. Os 14 testes dirigidos, lint sem erros (13 avisos anteriores), tipos e compilação webpack passaram.

Não testados em conta real, Firefox ou celular físico. Sistemas que usam barras sobrepostas podem ocultá-las quando a lista está parada.
