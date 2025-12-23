const { loadFeature, defineFeature } = require('jest-cucumber');
const { beforeEach, afterEach } = require('@jest/globals');
const { validateConfig } = require('../src/config/trello.config');
const cardService = require('../src/services/card.service');
const { setupTestEnvironment } = require('../src/helpers/board-setup.helper');
const { deleteBoard, shouldCleanupAfterTests } = require('../src/helpers/cleanup.helper');
const { shouldUseExistingBoard } = require('../src/config/test-board.config');

const feature = loadFeature('./features/card-creation-edit.feature');

defineFeature(feature, (test) => {
  let testBoardId;
  let testListId;
  let testCardId;
  let boardCreated = false;
  let response;

  beforeEach(async () => {
    testCardId = undefined;
    response = undefined;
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
    if (testCardId && shouldCleanupAfterTests()) {
      try {
        await cardService.deleteCard(testCardId);
      } catch (error) {
        console.error(`Could not delete card ${testCardId}:`, error.message);
      }
    }

    if (testBoardId && boardCreated && !shouldUseExistingBoard()) {
      await deleteBoard(testBoardId);
    }
  });

  test('Criar card e editar com sucesso', ({ given, when, then }) => {
    given('que estou autenticado na API do Trello', () => {
      expect(testBoardId).toBeDefined();
    });

    given('existe um board válido', () => {
      expect(testBoardId).toBeDefined();
    });

    given('existe uma list válida no board', () => {
      expect(testListId).toBeDefined();
    });

    when('crio um card com nome "Card de Teste"', async () => {
      response = await cardService.createCard({
        name: 'Card de Teste',
        desc: 'Descrição inicial do card',
        idList: testListId
      });
      if (response.status === 200) {
        testCardId = response.data.id;
      }
    });

    when('descrição "Descrição inicial do card"', () => {
      expect(response).toBeDefined();
      expect(response.status).toBe(200);
      expect(response.data).toBeDefined();
    });

    then('o card deve ser criado com sucesso', () => {
      expect(response.status).toBe(200);
      expect(response.data).toBeDefined();
      expect(response.data.id).toBeDefined();
      expect(testCardId).toBe(response.data.id);
    });

    then('o card deve ter o nome "Card de Teste"', () => {
      expect(response.data.name).toBe('Card de Teste');
    });

    then('o card deve ter a descrição "Descrição inicial do card"', () => {
      expect(response.data.desc).toBe('Descrição inicial do card');
    });

    when('edito o card alterando o nome para "Card Editado"', async () => {
      expect(testCardId).toBeDefined();
      response = await cardService.updateCard(testCardId, {
        name: 'Card Editado',
        desc: 'Descrição editada do card'
      });
    });

    when('alterando a descrição para "Descrição editada do card"', () => {
      expect(response.status).toBe(200);
    });

    then('o card deve ser atualizado com sucesso', () => {
      expect(response.status).toBe(200);
      expect(response.data.id).toBe(testCardId);
    });

    then('o card deve ter o nome "Card Editado"', () => {
      expect(response.data.name).toBe('Card Editado');
    });

    then('o card deve ter a descrição "Descrição editada do card"', () => {
      expect(response.data.desc).toBe('Descrição editada do card');
    });
  });

  test('Criar card e adicionar anexo com título', ({ given, when, then }) => {
    let attachmentResponse;
    let cardForAttachment;

    given('que estou autenticado na API do Trello', () => {
      expect(testBoardId).toBeDefined();
    });

    given('existe um board válido', () => {
      expect(testBoardId).toBeDefined();
    });

    given('existe uma list válida no board', () => {
      expect(testListId).toBeDefined();
    });

    when('crio um card com nome "Card com Anexo"', async () => {
      response = await cardService.createCard({
        name: 'Card com Anexo',
        desc: 'Card para testar anexos',
        idList: testListId
      });
      if (response.status === 200) {
        cardForAttachment = response.data.id;
        testCardId = cardForAttachment;
      }
    });

    when('descrição "Card para testar anexos"', () => {
      expect(response.status).toBe(200);
      expect(response.data).toBeDefined();
    });

    then('o card deve ser criado com sucesso', () => {
      expect(response.status).toBe(200);
      expect(response.data).toBeDefined();
      expect(response.data.id).toBeDefined();
      expect(cardForAttachment).toBe(response.data.id);
    });

    when('adiciono um anexo ao card com nome "Anexo de Teste"', async () => {
      expect(cardForAttachment).toBeDefined();
      attachmentResponse = await cardService.addAttachmentToCard(cardForAttachment, {
        name: 'Anexo de Teste',
        url: 'https://example.com/document.pdf'
      });
    });

    when('url "https://example.com/document.pdf"', () => {
      expect(attachmentResponse.status).toBe(200);
    });

    then('o anexo deve ser adicionado com sucesso', () => {
      expect(attachmentResponse.status).toBe(200);
      expect(attachmentResponse.data).toBeDefined();
      expect(attachmentResponse.data.id).toBeDefined();
    });

    then('o anexo deve ter o nome "Anexo de Teste"', () => {
      expect(attachmentResponse.data.name).toBe('Anexo de Teste');
    });
  });
});
