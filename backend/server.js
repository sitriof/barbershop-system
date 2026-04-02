//backend/server.js

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();


app.use(cors());
app.use(express.json());
 
// Rutas principales
app.use('/api/auth', require('./api/auth'));
app.use('/api/usuarios', require('./api/usuarios'));

app.use('/api/servicios', require('./api/servicios'));
app.use('/api/cola-espera', require('./api/colaEspera'));
app.use('/api/turnos', require('./api/turnos'));

app.use('/api/horarios', require('./api/horarios'));

app.use('/api/reportes', require('./api/reportes'))

app.get('/', (req, res) => {
  res.send('API BarberShop funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
