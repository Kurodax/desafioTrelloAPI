const { getTestBoardId, shouldUseExistingBoard } = require('../config/test-board.config');
const boardService = require('../services/board.service');
const listService = require('../services/list.service');

async function getOrCreateTestBoard() {
  if (shouldUseExistingBoard()) {
    const boardId = getTestBoardId();
    const response = await boardService.getBoard(boardId);
    
    if (response.status === 200) {
      return {
        id: response.data.id,
        name: response.data.name,
        created: false
      };
    } else {
      throw new Error(`Failed to get existing board: ${response.status}`);
    }
  } else {
    const boardName = `Test Board ${Date.now()}`;
    const response = await boardService.createBoard({
      name: boardName
    });
    
    if (response.status === 200) {
      return {
        id: response.data.id,
        name: response.data.name,
        created: true
      };
    } else {
      throw new Error(`Failed to create board: ${response.status}`);
    }
  }
}

async function getOrCreateTestList(boardId, listName = 'Test List') {
  const listsResponse = await listService.getListsByBoard(boardId);
  
  if (listsResponse.status === 200 && Array.isArray(listsResponse.data)) {
    const existingList = listsResponse.data.find(list => 
      list.name === listName && !list.closed
    );
    
    if (existingList) {
      return {
        id: existingList.id,
        name: existingList.name,
        created: false
      };
    }
  }
  
  const response = await listService.createList({
    name: listName,
    idBoard: boardId
  });
  
  const listsResponseAfter = await listService.getListsByBoard(boardId);
  if (listsResponseAfter.status === 200 && Array.isArray(listsResponseAfter.data)) {
    const existingList = listsResponseAfter.data.find(list => 
      list.name === listName && !list.closed
    );
    if (existingList) {
      return {
        id: existingList.id,
        name: existingList.name,
        created: response.status === 200 && response.data?.id === existingList.id
      };
    }
  }
  
  if (response.status === 200) {
    return {
      id: response.data.id,
      name: response.data.name,
      created: true
    };
  } else {
    throw new Error(`Failed to create list: ${response.status}`);
  }
}

async function setupTestEnvironment(listName = 'Test List') {
  const board = await getOrCreateTestBoard();
  const list = await getOrCreateTestList(board.id, listName);
  
  return {
    boardId: board.id,
    boardName: board.name,
    boardCreated: board.created,
    listId: list.id,
    listName: list.name,
    listCreated: list.created
  };
}

module.exports = {
  getOrCreateTestBoard,
  getOrCreateTestList,
  setupTestEnvironment
};

