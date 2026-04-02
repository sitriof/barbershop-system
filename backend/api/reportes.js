const router = require('express').Router();
const { agendaConPrecio } = require('../controllers/reportesController');

/* Ruta pública solo-lectura */
router.get('/agenda-con-precio', agendaConPrecio);

module.exports = router;
