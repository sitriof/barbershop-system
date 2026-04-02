/* Nuevo controlador */

const Turno = require('../models/Turno');

/* GET /api/reportes/agenda-con-precio
   Devuelve todos los turnos, con precio del servicio incluido */
exports.agendaConPrecio = async (_req, res) => {
  try {
    const turnos = await Turno.find()
      .populate('cliente_id', 'nombre telefono')
      .populate('servicio_id', 'nombre precio')      // ← añadimos precio
      .sort({ fecha: 1, hora: 1 });

    res.json(turnos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener agenda' });
  }
};
