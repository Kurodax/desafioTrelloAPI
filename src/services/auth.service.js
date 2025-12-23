const { get } = require('../helpers/api.helper');

async function validateAuth(apiKey, token) {
  const response = await get('/members/me', { key: apiKey, token });
  return response;
}

async function validateCurrentAuth() {
  return await get('/members/me');
}

module.exports = {
  validateAuth,
  validateCurrentAuth
};

