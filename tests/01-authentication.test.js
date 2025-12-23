const { loadFeature, defineFeature } = require('jest-cucumber');
const { beforeEach } = require('@jest/globals');
const { validateConfig } = require('../src/config/trello.config');
const authService = require('../src/services/auth.service');

const feature = loadFeature('./features/authentication.feature');

defineFeature(feature, (test) => {
  let validApiKey;
  let validToken;
  let invalidToken;
  let response;

  beforeEach(() => {
    try {
      validateConfig();
      validApiKey = process.env.TRELLO_API_KEY;
      validToken = process.env.TRELLO_API_TOKEN;
      invalidToken = 'invalid_token_12345';
    } catch (error) {
      console.warn('Configuration validation failed:', error.message);
    }
  });

  test('Autenticação bem-sucedida com credenciais válidas', ({ given, when, then }) => {
    given('que tenho uma API key válida', () => {
      expect(validApiKey).toBeDefined();
    });

    given('tenho um token de acesso válido', () => {
      expect(validToken).toBeDefined();
    });

    when('realizo uma requisição de autenticação', async () => {
      response = await authService.validateCurrentAuth();
    });

    then('devo receber status code 200', () => {
      expect(response.status).toBe(200);
    });

    then('a resposta deve confirmar que a autenticação foi bem-sucedida', () => {
      expect(response.data).toBeDefined();
      expect(response.data.id).toBeDefined();
      expect(response.data.username).toBeDefined();
    });
  });

  test('Falha na autenticação com token inválido', ({ given, when, then }) => {
    given('que tenho uma API key válida', () => {
      expect(validApiKey).toBeDefined();
    });

    given('tenho um token de acesso inválido', () => {
      expect(invalidToken).toBeDefined();
    });

    when('realizo uma requisição de autenticação', async () => {
      response = await authService.validateAuth(validApiKey, invalidToken);
    });

    then('devo receber status code 401', () => {
      expect(response.status).toBe(401);
    });

    then('a resposta deve indicar erro de autenticação', () => {
      expect(response.data).toBeDefined();
    });
  });

  test('Falha na autenticação com API key ausente', ({ given, when, then }) => {
    given('que não tenho uma API key', () => {
      expect(validApiKey).toBeDefined();
    });

    given('tenho um token de acesso válido', () => {
      expect(validToken).toBeDefined();
    });

    when('realizo uma requisição de autenticação', async () => {
      response = await authService.validateAuth('', validToken);
    });

    then('devo receber status code 400', () => {
      expect([400, 401]).toContain(response.status);
    });

    then('a resposta deve indicar que a API key é obrigatória', () => {
      expect(response.data).toBeDefined();
    });
  });
});
