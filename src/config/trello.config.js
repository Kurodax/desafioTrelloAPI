require('dotenv').config();

const config = {
  apiKey: process.env.TRELLO_API_KEY,
  apiToken: process.env.TRELLO_API_TOKEN,
  baseUrl: process.env.TRELLO_BASE_URL || 'https://api.trello.com/1'
};

function validateConfig() {
  if (!config.apiKey) {
    throw new Error('TRELLO_API_KEY is required. Please set it in your .env file.');
  }
  if (!config.apiToken) {
    throw new Error('TRELLO_API_TOKEN is required. Please set it in your .env file.');
  }
}

function getQueryParams() {
  return {
    key: config.apiKey,
    token: config.apiToken
  };
}

function getUrl(endpoint) {
  const params = new URLSearchParams(getQueryParams());
  return `${config.baseUrl}${endpoint}?${params.toString()}`;
}

module.exports = {
  config,
  validateConfig,
  getQueryParams,
  getUrl
};

