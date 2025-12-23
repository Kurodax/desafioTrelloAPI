# language: pt
Funcionalidade: Autenticação na API do Trello
  Como um usuário
  Eu quero realizar autenticação na API do Trello
  Para obter um token de acesso válido

  Cenário: Autenticação bem-sucedida com credenciais válidas
    Dado que tenho uma API key válida
    E tenho um token de acesso válido
    Quando realizo uma requisição de autenticação
    Então devo receber status code 200
    E a resposta deve confirmar que a autenticação foi bem-sucedida

  Cenário: Falha na autenticação com token inválido
    Dado que tenho uma API key válida
    E tenho um token de acesso inválido
    Quando realizo uma requisição de autenticação
    Então devo receber status code 401
    E a resposta deve indicar erro de autenticação

  Cenário: Falha na autenticação com API key ausente
    Dado que não tenho uma API key
    E tenho um token de acesso válido
    Quando realizo uma requisição de autenticação
    Então devo receber status code 400
    E a resposta deve indicar que a API key é obrigatória

