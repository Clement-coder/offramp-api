const express = require('express');
const router = express.Router();
const { executeOfframp } = require('../controllers/offrampsController');

router.post('/', executeOfframp);

module.exports = router;
