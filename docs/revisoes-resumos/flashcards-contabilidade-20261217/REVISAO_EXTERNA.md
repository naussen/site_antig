# Flashcards de Contabilidade conferidos em 17/12/2026

[APROVADOS.json](APROVADOS.json) reúne os oito cartões aprovados na auditoria, com o ID da seção, a posição na lista original e as referências de conferência. O arquivo é um registro editorial. Para atualizar a página de estudo, primeiro reconcilie os cartões com a versão publicada de cada seção.

| Tópico | Examinados | Aprovados no arquivo | Excluídos | Pendentes |
| --- | ---: | ---: | ---: | ---: |
| Ponto de equilíbrio | 10 | 7 | 0 | 3 |
| Patrimônio líquido | 3 | 1 | 1 | 1 |
| CPC 36 — Demonstrações consolidadas | 2 | 0 | 2 | 0 |

Outros 2.088 cartões aguardam conferência. As cópias integrais dos módulos ficaram fora deste pacote para evitar substituir resumos ou esvaziar seções existentes. O CPC 36 ficou retido porque a cópia filtrada deixaria duas seções sem cartões caso substituísse o material publicado.

As referências para Ponto de equilíbrio cobrem os cálculos contábil, econômico e financeiro e a margem de segurança. [OpenStax, § 3.2](https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars) · [OpenStax, § 3.5](https://openstax.org/books/principles-managerial-accounting/pages/3-5-calculate-and-interpret-a-companys-margin-of-safety-and-operating-leverage) · [UFFS, equilíbrio econômico](https://rd.uffs.edu.br/bitstream/prefix/1041/1/BOLZAN.pdf#page=65) · [UFFS, equilíbrio financeiro](https://rd.uffs.edu.br/bitstream/prefix/2225/1/ADAMS.pdf#page=36)

O cartão de Patrimônio líquido foi verificado no caput do art. 182. [Lei 6.404/1976](https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm#art182)

## Validação

- Cada cartão do pacote foi comparado ao original pela posição e à cópia auditada. Os oito passaram no esquema compartilhado da API e da CLI. As três cópias revisadas passaram no validador local.
- Dos 109 arquivos antigos, 54 passaram na validação estrutural. Os outros 55 têm erros em IDs de tópico, títulos, Markdown ou formato de flashcard. A aceitação estrutural não atesta revisão editorial.
- A checagem de dependências apontou um aviso moderado em `semver` no arquivo de dependências existente. A alteração do importador não modificou esse arquivo.
- A publicação deste registro em Git não aplica os cartões ao Site. Nenhum dado foi gravado no Supabase.
