const { get, post, put, delete: del } = require('../helpers/api.helper');

async function createCard(cardData) {
  const response = await post('/cards', cardData);
  return response;
}

async function getCard(cardId) {
  const response = await get(`/cards/${cardId}`);
  return response;
}

async function updateCard(cardId, cardData) {
  const response = await put(`/cards/${cardId}`, cardData);
  return response;
}

async function archiveCard(cardId) {
  const response = await put(`/cards/${cardId}`, { closed: true });
  return response;
}

async function deleteCard(cardId) {
  const archiveResponse = await archiveCard(cardId);
  if (archiveResponse.status === 200) {
    const response = await del(`/cards/${cardId}`);
    return response;
  }
  return archiveResponse;
}

async function getCardsByList(listId) {
  const response = await get(`/lists/${listId}/cards`);
  return response;
}

async function getCardsByBoard(boardId) {
  const response = await get(`/boards/${boardId}/cards`);
  return response;
}

async function addAttachmentToCard(cardId, attachmentData) {
  const response = await post(`/cards/${cardId}/attachments`, {}, attachmentData);
  return response;
}

async function addLabelToCard(cardId, labelId) {
  const response = await post(`/cards/${cardId}/idLabels`, {}, { value: labelId });
  return response;
}

async function createLabelOnCard(cardId, labelData) {
  const response = await post(`/cards/${cardId}/labels`, {}, labelData);
  return response;
}

async function removeLabelFromCard(cardId, labelId) {
  const response = await del(`/cards/${cardId}/idLabels/${labelId}`);
  return response;
}

async function getCardAttachments(cardId) {
  const response = await get(`/cards/${cardId}/attachments`);
  return response;
}

module.exports = {
  createCard,
  getCard,
  updateCard,
  archiveCard,
  deleteCard,
  getCardsByList,
  getCardsByBoard,
  addAttachmentToCard,
  getCardAttachments,
  addLabelToCard,
  createLabelOnCard,
  removeLabelFromCard
};

