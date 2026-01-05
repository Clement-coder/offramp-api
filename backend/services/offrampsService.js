const axios = require('axios');
require('dotenv').config();

const apiClient = axios.create({
  baseURL: 'https://processor-prod.up.railway.app', // API root
  headers: {
    'x-service-key': process.env.OFFRAMP_API_KEY,
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

module.exports = apiClient;
