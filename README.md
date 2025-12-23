# Trello API Test Automation

Projeto de automação de testes para a API do Trello utilizando Node.js, Jest, SuperTest e BDD com Cucumber.

**Autor:** Lucas Kuroda

## Descrição

Este projeto implementa testes automatizados para a API do Trello, cobrindo os seguintes cenários:

1. Autenticação na API do Trello (obter token de acesso)
2. Criar um card e editar esse card
3. Excluir o card e limpar dados gerados pela automação

Os testes incluem casos de sucesso e fluxos alternativos (token inválido, recursos inexistentes, etc.).

## Estrutura do Projeto

```
trello-api-automation/
├── src/
│   ├── config/
│   │   ├── trello.config.js
│   │   └── test-board.config.js
│   ├── helpers/
│   │   ├── api.helper.js
│   │   ├── board-setup.helper.js
│   │   └── cleanup.helper.js
│   └── services/
│       ├── auth.service.js
│       ├── board.service.js
│       ├── card.service.js
│       └── list.service.js
├── tests/
│   ├── 01-authentication.test.js
│   ├── 02-card-creation-edit.test.js
│   └── 03-card-deletion-cleanup.test.js
├── features/
│   ├── authentication.feature
│   ├── card-creation-edit.feature
│   └── card-deletion-cleanup.feature
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (versão 6 ou superior)
- Conta no Trello
- API Key e Token do Trello

## Instalação

1. Clone o repositório ou navegue até o diretório do projeto:

```bash
cd trello-api-automation
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas credenciais do Trello. Consulte o arquivo `.env.example` para ver as variáveis necessárias.

## Executando os Testes

### Executar todos os testes

```bash
npm test
```

### Executar testes em modo watch

```bash
npm run test:watch
```

### Executar testes com relatório de cobertura

```bash
npm run test:coverage
```

### Executar testes e gerar dashboard HTML

```bash
# Executa os testes e abre o dashboard automaticamente (macOS/Linux)
npm run test:dashboard

# Executa os testes e abre o dashboard automaticamente (Windows)
npm run test:dashboard:win

# Ou simplesmente execute os testes normalmente - o dashboard será gerado automaticamente
npm test
# Depois abra manualmente: test-results/test-report.html
```

O dashboard HTML será gerado automaticamente em `test-results/test-report.html` sempre que você executar os testes. O dashboard inclui:

- **Visão geral dos testes**: Total de testes executados, passou/falhou
- **Estatísticas detalhadas**: Tempo de execução, taxa de sucesso
- **Detalhes de cada teste**: Nome, status, duração, mensagens de erro (se houver)
- **Logs do console**: Todas as mensagens de log durante a execução
- **Filtros e busca**: Facilita encontrar testes específicos
- **Interface visual moderna**: Dashboard interativo e fácil de navegar

### Executar um arquivo de teste específico

```bash
# Testes de autenticação
npm test -- tests/01-authentication.test.js

# Testes de criação e edição de card
npm test -- tests/02-card-creation-edit.test.js

# Testes de exclusão e limpeza
npm test -- tests/03-card-deletion-cleanup.test.js
```

### Executar testes por nome (padrão)

```bash
# Executar apenas testes que contenham "authentication" no nome
npm test -- --testNamePattern="authentication"

# Executar apenas testes que contenham "create" no nome
npm test -- --testNamePattern="create"
```

### Opções adicionais

**Modo verboso (mais detalhes):**
```bash
npm test -- --verbose
```

**Parar no primeiro erro:**
```bash
npm test -- --bail
```

**Executar testes sequencialmente:**
```bash
npm test -- --runInBand
```

**Executar testes silenciosamente (sem logs do dotenv):**
```bash
npm test 2>&1 | grep -v "dotenv"
```

## Cenários de Teste

### 1. Autenticação (`01-authentication.test.js`)

- Autenticação bem-sucedida com credenciais válidas
- Falha na autenticação com token inválido
- Falha na autenticação com API key ausente

### 2. Criação e Edição de Card (`02-card-creation-edit.test.js`)

- Criar card com sucesso
- Editar card com sucesso (alterar nome e descrição)
- Verificar que as alterações foram aplicadas

### 3. Exclusão e Limpeza (`03-card-deletion-cleanup.test.js`)

- Excluir card com sucesso
- Falha ao excluir card já deletado
- Falha ao excluir card com ID inválido
- Limpar todos os cards de teste do board

## BDD com Cucumber

O projeto utiliza BDD (Behavior-Driven Development) com Cucumber através do `jest-cucumber`. Os cenários de teste estão escritos em formato Gherkin na pasta `features/` e são executados diretamente pelos testes:

- `features/authentication.feature` - Cenários de autenticação
- `features/card-creation-edit.feature` - Cenários de criação e edição de card
- `features/card-deletion-cleanup.feature` - Cenários de exclusão e limpeza

Os arquivos de teste em `tests/` carregam os arquivos `.feature` e implementam as step definitions correspondentes, permitindo que os cenários BDD sejam executados como testes automatizados.

### Configuração do Editor (VS Code)

Para melhor experiência de desenvolvimento com syntax highlighting e ícones corretos para arquivos `.feature`, recomenda-se instalar a extensão do Cucumber:

1. Abra o VS Code
2. Vá em Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Procure por "Cucumber" e instale uma das extensões recomendadas:
   - **Cucumber (Gherkin) Full Support** (por Cucumber)
   - **Cucumber AutoComplete** (por alexkrechik)

O projeto já inclui configurações no `.vscode/settings.json` para associar arquivos `.feature` ao tipo Gherkin automaticamente.

## API Endpoints Testados

### Autenticação
- `GET /members/me` - Valida autenticação e retorna informações do usuário

### Cards
- `POST /cards` - Cria um novo card
- `GET /cards/{id}` - Obtém um card específico
- `PUT /cards/{id}` - Atualiza um card
- `DELETE /cards/{id}` - Deleta um card
- `GET /boards/{id}/cards` - Obtém todos os cards de um board

### Boards e Lists
- `GET /boards/{id}` - Obtém um board específico
- `GET /boards/{id}/lists` - Obtém todas as lists de um board
- `POST /lists` - Cria uma nova list

## Limpeza Automática

O projeto inclui funções de limpeza automática que removem todos os dados de teste criados durante a execução dos testes. Isso garante que o ambiente permaneça limpo após cada execução.

A limpeza pode ser controlada através da variável de ambiente `TRELLO_CLEANUP_AFTER_TESTS` no arquivo `.env`.

## Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Jest** - Framework de testes
- **jest-cucumber** - Integração BDD/Cucumber com Jest
- **Axios** - Cliente HTTP para requisições API
- **SuperTest** - Biblioteca para testes de API
- **dotenv** - Gerenciamento de variáveis de ambiente

## Scripts Disponíveis

- `npm test` - Executa todos os testes (gera dashboard HTML automaticamente)
- `npm run test:watch` - Executa testes em modo watch
- `npm run test:coverage` - Gera relatório de cobertura de código
- `npm run test:dashboard` - Executa testes e abre o dashboard HTML automaticamente (macOS/Linux)
- `npm run test:dashboard:win` - Executa testes e abre o dashboard HTML automaticamente (Windows)

## Observações Importantes

1. **Segurança**: Nunca commite o arquivo `.env` com credenciais reais. O arquivo `.env` está no `.gitignore` por padrão. Use o `.env.example` como template.

2. **Credenciais**: Mantenha suas credenciais seguras e não as compartilhe publicamente. Use variáveis de ambiente ou um gerenciador de segredos em ambientes de produção.

3. **Limpeza**: Os testes podem criar boards temporários que são automaticamente removidos após a execução. Certifique-se de que suas credenciais têm permissão para criar e deletar boards.

4. **Rate Limiting**: A API do Trello possui limites de taxa. Se você executar muitos testes rapidamente, pode encontrar erros 429 (Too Many Requests).

5. **Ambiente de Teste**: Recomenda-se usar uma conta de teste do Trello para evitar impactos em dados de produção.

## Referências

- [Documentação da API do Trello](https://developers.trello.com/docs/api-introduction)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Axios Documentation](https://axios-http.com/docs/intro)

## Licença

ISC
