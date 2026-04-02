// backend/controllers/horariosController.js

const Horario = require('../models/Horario');

const HORAS_DEF = ['09:00','10:00','11:00','12:00','14:00','15:00','16:00'];

const plantilla = (barberoId) => ({
  barbero: barberoId,
  dias: ['Lun','Mar','Mié','Jue','Vie','Sáb'].map(d => ({
    dia: d,
    slots: HORAS_DEF.map(h => ({ hora: h, disponible: false }))
  }))
});

/* GET /api/horarios  (barbero autenticado)
   - Si ya existe → lo devuelve.
   - Si no existe → crea documento base y lo devuelve. */
exports.obtenerHorarioMasReciente = async (_req, res) => {
  const h = await Horario.findOne().sort({ updatedAt: -1 });
  if (!h) return res.status(404).json({ error: 'No hay horarios definidos' });
  res.json(h);                       // { barbero, dias:[{dia,slots}] }
};

/* PUT /api/horarios  (barbero) */
exports.actualizarHorarios = async (req, res) => {
  await Horario.findOneAndUpdate(
    { barbero: req.user.id },
    { dias: req.body.dias },
    { upsert: true }
  );
  res.sendStatus(204);
};
