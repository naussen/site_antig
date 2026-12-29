# Revisão da homologação
Escopo solicitado: ambiente isolado para T10 e T11. Entrega parcial com inicialização de leitura, preparação da pilha e teste independente em banco nativo. Ver [ambiente](AMBIENTE.md) e [controle](CONTROLE.md).
## Evidência e revisão
Comparar com f8924c4 nesta pasta. Os arquivos iniciar.mjs, preparar_servicos.py e banco-local.py ficam fora da aplicação. Verificados ambos os builds, loopback, Chrome, recusa de escrita em leitura, interrupção sem Auth e reconexão PostgreSQL. A versão de leitura está disponível na estação. As cópias de execução ficam fora do repositório.
## Pontos a reconferir
O perfil local omite correções históricas dependentes de dados e uma definição posterior substituída. Verificar as políticas no Supabase local real e os retornos Google dos dois aplicativos. A etapa privada do iniciador ainda não foi executada com os serviços ligados. A aprovação das jornadas e o teste de capacidade integrado permanecem abertos.
