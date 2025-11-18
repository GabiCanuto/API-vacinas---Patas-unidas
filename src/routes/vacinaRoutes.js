const express = require('express');
const router = express.Router();
const vacinaController = require('../controllers/vacinaController');

// POST /vacinas
router.post('/', vacinaController.cadastrarVacina);

// GET /vacinas
router.get('/', vacinaController.listarVacinas);

module.exports = router;
