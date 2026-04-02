// backend/controllers/colaEsperaController.js
const Turno = require('../models/Turno');
const Usuario = require('../models/Usuario');
const Servicio = require('../models/Servicio');

const obtenerColaEspera = async (req, res) => {
  try {
    const turnos = await Turno.find({ estado: 'pendiente' })
      .sort({ fecha: 1, hora: 1 })
      .populate('cliente_id', 'nombre email')
      .populate('servicio_id', 'nombre duracion_min');

    res.json(turnos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la cola de espera' });
  }
};

module.exports = {
  obtenerColaEspera,
};
