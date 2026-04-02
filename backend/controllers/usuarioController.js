const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');

const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono, password } = req.body;

  try {
    const actualizaciones = {};

    if (nombre !== undefined) actualizaciones.nombre = nombre;
    if (email !== undefined) actualizaciones.email = email;
    if (telefono !== undefined) actualizaciones.telefono = telefono;

    if (password) {
      const hash = await bcrypt.hash(password, 10);
      actualizaciones.password_hash = hash;
    }

    const usuarioActualizado = await Usuario.findByIdAndUpdate(id, actualizaciones, {
      new: true,
    });

    if (!usuarioActualizado) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ mensaje: 'Perfil actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar perfil', detalle: err.message });
  }
};

module.exports = {
  actualizarUsuario
};
