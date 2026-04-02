// backend/api/horarios.js

const router = require('express').Router();
const auth   = require('../middleware/auth');
const {
  obtenerHorarioMasReciente,
  actualizarHorarios
} = require('../controllers/horariosController');

router.get('/', obtenerHorarioMasReciente); // ← sin auth
router.put('/', auth, actualizarHorarios);  // ← barbero

module.exports = router;
