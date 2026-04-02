// backend/api/usuarios.js
const express = require('express');
const router = express.Router();

const {
  actualizarUsuario,
} = require('../controllers/usuarioController');

router.put('/:id', actualizarUsuario);

module.exports = router;
