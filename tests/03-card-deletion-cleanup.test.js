const { loadFeature, defineFeature } = require('jest-cucumber');
const { beforeEach, afterEach } = require('@jest/globals');
const { validateConfig } = require('../src/config/trello.config');
const cardService = require('../src/services/card.service');
const { setupTestEnvironment } = require('../src/helpers/board-setup.helper');
const { deleteAllCardsFromBoard, deleteBoard, shouldCleanupAfterTests } = require('../src/helpers/cleanup.helper');
const { shouldUseExistingBoard } = require('../src/config/test-board.config');

const feature = loadFeature('./features/card-deletion-cleanup.feature');

defineFeature(feature, (test) => {
  let testBoardId;
  let testListId;
  let testCardId;
  let boardCreated = false;
  const createdCardIds = [];
  let response;

  beforeEach(async () => {
    try {
      validateConfig();
      const setup = await setupTestEnvironment('Test List');
      testBoardId = setup.boardId;
      testListId = setup.listId;
      boardCreated = setup.boardCreated;
    } catch (error) {
      console.error('Setup failed:', error.message);
    }
  });

  afterEach(async () => {
    if (shouldCleanupAfterTests()) {
      if (testBoardId) {
        await deleteAllCardsFromBoard(testBoardId);
      }
    }

    if (testBoardId && boardCreated && !shouldUseExistingBoard()) {
      await deleteBoard(testBoardId);
    }
  });

  test('Excluir card com sucesso', ({ given, when, then }) => {
    given('que estou autenticado na API do Trello', async () => {
      const cardResponse = await cardService.createCard({
        name: 'Card to Delete',
        desc: 'This card will be deleted',
        idList: testListId
      });

      if (cardResponse.status === 200) {
        testCardId = cardResponse.data.id;
      }
    });

    given('existe um card criado', () => {
      expect(testCardId).toBeDefined();
    });

    when('excluo o card', async () => {
      response = await cardService.deleteCard(testCardId);
    });

    then('devo receber status code 200', () => {
      expect(response.status).toBe(200);
    });

    then('o card deve ser excluído com sucesso', async () => {
      const getResponse = await cardService.getCard(testCardId);
      expect(getResponse.status).toBe(404);
    });

    then('ao tentar buscar o card, devo receber status code 404', async () => {
      const getResponse = await cardService.getCard(testCardId);
      expect(getResponse.status).toBe(404);
    });
  });

  test('Falha ao excluir card já deletado', ({ given, when, then }) => {
    let cardToDelete;

    given('que estou autenticado na API do Trello', async () => {
      const cardResponse = await cardService.createCard({
        name: 'Card to Delete Twice',
        idList: testListId
      });

      if (cardResponse.status === 200) {
        cardToDelete = cardResponse.data.id;
        await cardService.deleteCard(cardToDelete);
      }
    });

    given('existe um card que foi previamente deletado', () => {
      expect(cardToDelete).toBeDefined();
    });

    when('tento excluir o card novamente', async () => {
      response = await cardService.deleteCard(cardToDelete);
    });

    then('devo receber status code 404', () => {
      expect(response.status).toBe(404);
    });

    then('a resposta deve indicar que o card não foi encontrado', () => {
      expect(response.data).toBeDefined();
    });
  });

  test('Falha ao excluir card com ID inválido', ({ given, when, then }) => {
    given('que estou autenticado na API do Trello', () => {
      expect(testBoardId).toBeDefined();
    });

    given('uso um ID de card inválido "cardInvalido123"', () => {
      testCardId = 'cardInvalido123';
    });

    when('tento excluir o card', async () => {
      response = await cardService.deleteCard(testCardId);
    });

    then('devo receber status code 404 ou 400', () => {
      expect([400, 404]).toContain(response.status);
    });

    then('a resposta deve indicar que o card não foi encontrado', () => {
      expect(response.data).toBeDefined();
    });
  });

  test('Limpar todos os cards de teste', ({ given, when, then }) => {
    given('que existem cards criados durante os testes', async () => {
      for (let i = 0; i < 3; i++) {
        const cardResponse = await cardService.createCard({
          name: `Test Card ${i + 1}`,
          desc: `Card for cleanup test ${i + 1}`,
          idList: testListId
        });

        if (cardResponse.status === 200) {
          createdCardIds.push(cardResponse.data.id);
        }
      }
      expect(createdCardIds.length).toBeGreaterThan(0);
    });

    when('executo a limpeza de cards', async () => {
      response = await deleteAllCardsFromBoard(testBoardId);
    });

    then('todos os cards de teste devem ser deletados', async () => {
      expect(response.length).toBeGreaterThan(0);

      for (const cardId of createdCardIds) {
        const cardResponse = await cardService.getCard(cardId);
        expect(cardResponse.status).toBe(404);
      }
    });

    then('não deve haver cards órfãos no board', async () => {
      const cardsResponse = await cardService.getCardsByBoard(testBoardId);
      if (cardsResponse.status === 200) {
        expect(cardsResponse.data.length).toBe(0);
      }
    });
  });
});
