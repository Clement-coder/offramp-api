// backend/testGetUser.js
const fetch = require('node-fetch'); // if Node.js < 18
require('dotenv').config();

const API_KEY = process.env.OFFRAMP_API_KEY; // safer than hardcoding

const options = {
  method: 'GET',
  headers: {
    'x-service-key': API_KEY
  }
};

fetch('https://processor-prod.up.railway.app/user', options)
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('Username:', data.data.name);
    } else {
      console.error('Error fetching user:', data.message);
    }
  })
  .catch(err => console.error('Fetch error:', err));