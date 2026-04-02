//backend/api/auth.js


const express = require('express');
const router = express.Router();
const {
  registrarUsuario,
  loginUsuario,
  obtenerPendientes,
  aprobarUsuario,
  rechazarUsuario
} = require('../controllers/authController');

// Registro e inicio de sesión
router.post('/registro', registrarUsuario);
router.post('/login', loginUsuario);

// Gestión de solicitudes
router.get('/pendientes', obtenerPendientes);
router.patch('/aprobar/:id', aprobarUsuario);
router.patch('/rechazar/:id', rechazarUsuario);

module.exports = router;
