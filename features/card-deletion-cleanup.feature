# language: pt
Funcionalidade: Exclusão de Card e Limpeza no Trello
  Como um usuário autenticado
  Eu quero excluir um card e limpar dados gerados pela automação
  Para manter o ambiente de teste limpo

  Cenário: Excluir card com sucesso
    Dado que estou autenticado na API do Trello
    E existe um card criado
    Quando excluo o card
    Então devo receber status code 200
    E o card deve ser excluído com sucesso
    E ao tentar buscar o card, devo receber status code 404

  Cenário: Falha ao excluir card já deletado
    Dado que estou autenticado na API do Trello
    E existe um card que foi previamente deletado
    Quando tento excluir o card novamente
    Então devo receber status code 404
    E a resposta deve indicar que o card não foi encontrado

  Cenário: Falha ao excluir card com ID inválido
    Dado que estou autenticado na API do Trello
    E uso um ID de card inválido "cardInvalido123"
    Quando tento excluir o card
    Então devo receber status code 404 ou 400
    E a resposta deve indicar que o card não foi encontrado

  Cenário: Limpar todos os cards de teste
    Dado que existem cards criados durante os testes
    Quando executo a limpeza de cards
    Então todos os cards de teste devem ser deletados
    E não deve haver cards órfãos no board

