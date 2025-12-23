require('dotenv').config();

const testBoardConfig = {
  boardId: process.env.TRELLO_TEST_BOARD_ID || '6949b4e02ec112ed281f9dbd',
  boardName: 'api_automation',
  useExistingBoard: process.env.TRELLO_USE_EXISTING_BOARD === 'true' || false,
  cleanupAfterTests: process.env.TRELLO_CLEANUP_AFTER_TESTS !== 'false'
};

function getTestBoardId() {
  return testBoardConfig.boardId;
}

function shouldUseExistingBoard() {
  return testBoardConfig.useExistingBoard;
}

function shouldCleanupAfterTests() {
  return testBoardConfig.cleanupAfterTests;
}

module.exports = {
  testBoardConfig,
  getTestBoardId,
  shouldUseExistingBoard,
  shouldCleanupAfterTests
};

