// backend/controllers/turnoController.js
const Turno = require('../models/Turno');
const Usuario = require('../models/Usuario');
const Servicio = require('../models/Servicio');

// Crear nuevo turno
const crearTurno = async (req, res) => {
  const { cliente_id, servicio_id, fecha, hora } = req.body;

  if (!cliente_id || !servicio_id || !fecha || !hora) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    const nuevoTurno = new Turno({
      cliente_id,
      servicio_id,
      fecha,
      hora,
      estado: 'pendiente',
      fecha_solicitud: new Date(),
    });

    await nuevoTurno.save();
    res.status(201).json({ mensaje: 'Turno solicitado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al solicitar turno', detalle: err.message });
  }
};

// Obtener el próximo turno pendiente de un cliente
const obtenerProximoTurno = async (req, res) => {
  const { cliente_id } = req.params;
  try {
    const turno = await Turno.findOne({ cliente_id, estado: 'pendiente' })
      .sort({ fecha: 1, hora: 1 })
      .populate('servicio_id', 'nombre duracion_min');
    
    if (!turno) {
      return res.status(404).json({ error: 'No hay turnos pendientes' });
    }

    res.json(turno);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el turno' });
  }
};

// Cancelar turno (actualizar estado a cancelado)
const cancelarTurno = async (req, res) => {
  const { id } = req.params;
  try {
    const turno = await Turno.findById(id);
    if (!turno) {
      return res.status(404).json({ error: 'Turno no encontrado' });
    }

    turno.estado = 'cancelado';
    await turno.save();

    res.json({ mensaje: 'Turno cancelado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al cancelar el turno' });
  }
};

// Obtener los turnos del barbero actual
const obtenerAgendaGeneral = async (req, res) => {
  try {
    const turnos = await Turno.find()
      .populate('cliente_id', 'nombre telefono')
      .populate('servicio_id', 'nombre')
      .sort({ fecha: 1, hora: 1 });

    res.json(turnos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener los turnos' });
  }
};

// Actualizar estado del turno
const actualizarEstadoTurno = async (req, res) => {
  try {
    const { turno_id } = req.params;
    const { estado } = req.body;

    const turno = await Turno.findById(turno_id);
    if (!turno) {
      return res.status(404).json({ error: 'Turno no encontrado' });
    }

    turno.estado = estado;
    await turno.save();

    res.json({ mensaje: 'Estado actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el estado del turno' });
  }
};

// Eliminar turnos cancelados o atendidos
const eliminarTurnosCancelados = async (req, res) => {
  try {
    const resultado = await Turno.deleteMany({
      $or: [
        { estado: { $regex: '^cancelado$', $options: 'i' } },
        { estado: { $regex: '^atendido$', $options: 'i' } }
      ]
    });

    res.status(200).json({
      mensaje: `Se eliminaron ${resultado.deletedCount} turnos.`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar los turnos', detalle: err.message });
  }
};



module.exports = {
  crearTurno,
  obtenerProximoTurno,
  cancelarTurno,
  obtenerAgendaGeneral,
  actualizarEstadoTurno,
  eliminarTurnosCancelados,
};
