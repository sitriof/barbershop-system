// backend/middleware/auth.js
const jwt = require('jsonwebtoken');

/**
 * Verifica el token JWT que llega en
 *   Authorization: "Bearer <token>"
 * Si es válido, coloca req.user = { id, rol } y continúa.
 */
module.exports = (req, res, next) => {
  try {
    const token = (req.headers.authorization || '').split(' ')[1]; // "Bearer token"
    if (!token) throw new Error('Token ausente');

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, rol: payload.rol };
    next();
  } catch {
    res.status(401).json({ mensaje: 'Token inválido o ausente' });
  }
};
