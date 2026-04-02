// backend/api/turnos.js
const express = require('express');
const router = express.Router();

const {
  crearTurno,
  obtenerProximoTurno,
  cancelarTurno,
  obtenerAgendaGeneral,
  actualizarEstadoTurno,
  eliminarTurnosCancelados
} = require('../controllers/turnoController');

// Ruta para crear nuevo turno
router.post('/', crearTurno);

// Ruta para obtener el próximo turno del cliente
router.get('/proximo/:cliente_id', obtenerProximoTurno);

// Ruta para cancelar un turno
router.delete('/:id', cancelarTurno);

// Obtener todos los turnos (agenda general)
router.get('/agenda', obtenerAgendaGeneral);

// Cambiar estado de un turno (por barbero)
router.patch('/estado/:turno_id', actualizarEstadoTurno);

// Nueva ruta para eliminar turnos cancelados o atendidos
router.delete('/eliminar-cancelados-o-atendidos', eliminarTurnosCancelados);

module.exports = router;
