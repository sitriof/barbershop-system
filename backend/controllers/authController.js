// controllers/authController.js

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const generarToken = (u) =>
  jwt.sign({ id: u._id, rol: u.rol }, process.env.JWT_SECRET, { expiresIn: '2h' });

/* ─────────────────── Registro ─────────────────── */

const registrarUsuario = async (req, res) => {
  const { nombre, email, telefono, password, confirmarPassword, rol } = req.body;

  if (!nombre || !email || !telefono || !password || !confirmarPassword || !rol)
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });

  if (password !== confirmarPassword)
    return res.status(400).json({ error: 'Las contraseñas no coinciden' });

  if (await Usuario.findOne({ email }))
    return res.status(400).json({ error: 'El correo ya está registrado' });

  const hash = await bcrypt.hash(password, 10);

  await new Usuario({
    nombre,
    email,
    telefono,
    password_hash: hash,
    rol,
    estado: 'pendiente'
  }).save();

  res.status(201).json({ mensaje: 'Solicitud enviada. Espera aprobación del barbero.' });
};

/* ─────────────────── Login ─────────────────── */

const loginUsuario = async (req, res) => {
  const { email, password } = req.body;

  const usuario = await Usuario.findOne({ email });
  if (!usuario) return res.status(401).json({ error: 'Correo o contraseña incorrectos' });

  if (!(await bcrypt.compare(password, usuario.password_hash)))
    return res.status(401).json({ error: 'Correo o contraseña incorrectos' });

  if (usuario.estado !== 'aprobado')
    return res.status(403).json({ error: 'Tu cuenta aún no ha sido aprobada' });

  const token = generarToken(usuario);

  res.json({
    token,
    usuario: { id: usuario._id, nombre: usuario.nombre, rol: usuario.rol }
  });
};

/* ─────────────────── Solicitudes ─────────────────── */

const obtenerPendientes = async (_req, res) => {
  const p = await Usuario.find({ estado: 'pendiente' }).select('-password_hash');
  res.json(p);
};

const aprobarUsuario = async (req, res) => {
  const u = await Usuario.findById(req.params.id);
  if (!u) return res.status(404).json({ error: 'Usuario no encontrado' });
  u.estado = 'aprobado';  await u.save();
  res.json({ mensaje: 'Usuario aprobado' });
};

const rechazarUsuario = async (req, res) => {
  const u = await Usuario.findById(req.params.id);
  if (!u) return res.status(404).json({ error: 'Usuario no encontrado' });
  u.estado = 'rechazado'; await u.save();
  res.json({ mensaje: 'Usuario rechazado' });
};

module.exports = {
  registrarUsuario,
  loginUsuario,
  obtenerPendientes,
  aprobarUsuario,
  rechazarUsuario
};
