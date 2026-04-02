// backend/models/Horario.js

const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema(
  { hora: String, disponible: { type: Boolean, default: false } },
  { _id: false }
);

const diaSchema = new mongoose.Schema(
  {
    dia: { type: String, enum: ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'] },
    slots: [slotSchema]
  },
  { _id: false }
);

const HorarioSchema = new mongoose.Schema(
  {
    barbero: { type: mongoose.Types.ObjectId, ref: 'User', unique: true },
    dias: [diaSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Horario', HorarioSchema);
