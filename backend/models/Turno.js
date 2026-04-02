//models//Turno.js
const mongoose = require('mongoose');

const TurnoSchema = new mongoose.Schema({
  cliente_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true,
  },
  barbero_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
  },
  servicio_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Servicio',
    required: true,
  },
  fecha: {
    type: String,
    required: true,
  },
  hora: {
    type: String,
    required: true,
  },
  estado: {
    type: String,
    enum: ['pendiente', 'confirmado', 'cancelado', 'atendido'],
    default: 'pendiente',
  },
  fecha_solicitud: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Turno', TurnoSchema);
