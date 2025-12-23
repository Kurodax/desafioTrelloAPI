const { get, post, put, delete: del } = require('../helpers/api.helper');

async function createBoard(boardData) {
  const response = await post('/boards', boardData);
  return response;
}

async function getBoard(boardId) {
  const response = await get(`/boards/${boardId}`);
  return response;
}

async function updateBoard(boardId, boardData) {
  const response = await put(`/boards/${boardId}`, boardData);
  return response;
}

async function deleteBoard(boardId) {
  const response = await del(`/boards/${boardId}`);
  return response;
}

async function getAllBoards() {
  const response = await get('/members/me/boards');
  return response;
}

module.exports = {
  createBoard,
  getBoard,
  updateBoard,
  deleteBoard,
  getAllBoards
};

