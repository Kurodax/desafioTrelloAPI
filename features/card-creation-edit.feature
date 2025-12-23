# language: pt
Funcionalidade: Criação e Edição de Card no Trello
  Como um usuário autenticado
  Eu quero criar um card e editá-lo
  Para gerenciar minhas tarefas de forma completa

  Cenário: Criar card e editar com sucesso
    Dado que estou autenticado na API do Trello
    E existe um board válido
    E existe uma list válida no board
    Quando crio um card com nome "Card de Teste"
    E descrição "Descrição inicial do card"
    Então o card deve ser criado com sucesso
    E o card deve ter o nome "Card de Teste"
    E o card deve ter a descrição "Descrição inicial do card"
    Quando edito o card alterando o nome para "Card Editado"
    E alterando a descrição para "Descrição editada do card"
    Então o card deve ser atualizado com sucesso
    E o card deve ter o nome "Card Editado"
    E o card deve ter a descrição "Descrição editada do card"

  Cenário: Criar card e adicionar anexo com título
    Dado que estou autenticado na API do Trello
    E existe um board válido
    E existe uma list válida no board
    Quando crio um card com nome "Card com Anexo"
    E descrição "Card para testar anexos"
    Então o card deve ser criado com sucesso
    Quando adiciono um anexo ao card com nome "Anexo de Teste"
    E url "https://example.com/document.pdf"
    Então o anexo deve ser adicionado com sucesso
    E o anexo deve ter o nome "Anexo de Teste"

