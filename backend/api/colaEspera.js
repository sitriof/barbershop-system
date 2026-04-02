// backend/api/colaEspera.js
const express = require('express');
const router = express.Router();
const { obtenerColaEspera } = require('../controllers/colaEsperaController');

router.get('/', obtenerColaEspera);

module.exports = router;
