const { get, post, put } = require('../helpers/api.helper');

async function createList(listData) {
  const response = await post('/lists', listData);
  return response;
}

async function getList(listId) {
  const response = await get(`/lists/${listId}`);
  return response;
}

async function getListsByBoard(boardId) {
  const response = await get(`/boards/${boardId}/lists`);
  return response;
}

async function updateList(listId, listData) {
  const response = await put(`/lists/${listId}`, listData);
  return response;
}

async function archiveList(listId) {
  const response = await put(`/lists/${listId}/closed`, {}, { value: true });
  return response;
}

module.exports = {
  createList,
  getList,
  getListsByBoard,
  updateList,
  archiveList
};

