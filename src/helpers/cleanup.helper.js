const { get, delete: del, put } = require('./api.helper');
const { shouldCleanupAfterTests: shouldCleanup } = require('../config/test-board.config');

async function deleteAllCardsFromBoard(boardId) {
  try {
    const cardsResponse = await get(`/boards/${boardId}/cards`);
    
    if (cardsResponse.status !== 200 || !Array.isArray(cardsResponse.data)) {
      return [];
    }

    const cards = cardsResponse.data;
    const deletionResults = [];

    for (const card of cards) {
      const deleteResponse = await del(`/cards/${card.id}`);
      deletionResults.push({
        cardId: card.id,
        status: deleteResponse.status
      });
    }

    return deletionResults;
  } catch (error) {
    console.error(`Error deleting cards from board ${boardId}:`, error.message);
    return [];
  }
}

async function deleteAllListsFromBoard(boardId) {
  try {
    const listsResponse = await get(`/boards/${boardId}/lists`);
    
    if (listsResponse.status !== 200 || !Array.isArray(listsResponse.data)) {
      return [];
    }

    const lists = listsResponse.data;
    const deletionResults = [];

    for (const list of lists) {
      const archiveResponse = await put(`/lists/${list.id}/closed`, {}, { value: true });
      deletionResults.push({
        listId: list.id,
        status: archiveResponse.status
      });
    }

    return deletionResults;
  } catch (error) {
    console.error(`Error deleting lists from board ${boardId}:`, error.message);
    return [];
  }
}

async function deleteBoard(boardId) {
  try {
    await deleteAllCardsFromBoard(boardId);
    await deleteAllListsFromBoard(boardId);
    const deleteResponse = await del(`/boards/${boardId}`);
    
    return {
      boardId,
      status: deleteResponse.status,
      success: deleteResponse.status === 200
    };
  } catch (error) {
    console.error(`Error deleting board ${boardId}:`, error.message);
    return {
      boardId,
      status: 500,
      success: false,
      error: error.message
    };
  }
}

async function cleanupBoards(boardIds) {
  const results = [];
  
  for (const boardId of boardIds) {
    const result = await deleteBoard(boardId);
    results.push(result);
  }
  
  return results;
}

module.exports = {
  deleteAllCardsFromBoard,
  deleteAllListsFromBoard,
  deleteBoard,
  cleanupBoards,
  shouldCleanupAfterTests: shouldCleanup
};

