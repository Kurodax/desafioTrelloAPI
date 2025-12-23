const axios = require('axios');
const { getUrl, getQueryParams } = require('../config/trello.config');

async function get(endpoint, params = {}) {
  try {
    const queryParams = { ...getQueryParams(), ...params };
    const separator = endpoint.includes('?') ? '&' : '?';
    const url = `${endpoint}${separator}${new URLSearchParams(queryParams).toString()}`;
    const fullUrl = url.startsWith('http') ? url : `https://api.trello.com/1${url}`;
    
    const response = await axios.get(fullUrl);
    return {
      status: response.status,
      data: response.data
    };
  } catch (error) {
    return {
      status: error.response?.status || 500,
      data: error.response?.data || { error: error.message }
    };
  }
}

async function post(endpoint, data = {}, params = {}) {
  try {
    const queryParams = { ...getQueryParams(), ...params };
    const separator = endpoint.includes('?') ? '&' : '?';
    const url = `${endpoint}${separator}${new URLSearchParams(queryParams).toString()}`;
    const fullUrl = url.startsWith('http') ? url : `https://api.trello.com/1${url}`;
    
    const isEmptyObject = Object.keys(data).length === 0;
    const requestBody = isEmptyObject ? undefined : data;
    
    const response = await axios.post(fullUrl, requestBody, {
      headers: requestBody ? { 'Content-Type': 'application/json' } : {}
    });
    return {
      status: response.status,
      data: response.data
    };
  } catch (error) {
    return {
      status: error.response?.status || 500,
      data: error.response?.data || { error: error.message }
    };
  }
}

async function put(endpoint, data = {}, params = {}) {
  try {
    const queryParams = { ...getQueryParams(), ...params };
    const separator = endpoint.includes('?') ? '&' : '?';
    const url = `${endpoint}${separator}${new URLSearchParams(queryParams).toString()}`;
    const fullUrl = url.startsWith('http') ? url : `https://api.trello.com/1${url}`;
    
    const response = await axios.put(fullUrl, data);
    return {
      status: response.status,
      data: response.data
    };
  } catch (error) {
    return {
      status: error.response?.status || 500,
      data: error.response?.data || { error: error.message }
    };
  }
}

async function del(endpoint, params = {}) {
  try {
    const queryParams = { ...getQueryParams(), ...params };
    const separator = endpoint.includes('?') ? '&' : '?';
    const url = `${endpoint}${separator}${new URLSearchParams(queryParams).toString()}`;
    const fullUrl = url.startsWith('http') ? url : `https://api.trello.com/1${url}`;
    
    const response = await axios.delete(fullUrl);
    return {
      status: response.status,
      data: response.data || {}
    };
  } catch (error) {
    return {
      status: error.response?.status || 500,
      data: error.response?.data || { error: error.message }
    };
  }
}

module.exports = {
  get,
  post,
  put,
  delete: del
};

