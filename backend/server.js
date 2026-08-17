// Importar librerías
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors()); // Permite que el frontend hable con el backend
app.use(express.json()); // Para entender datos en formato JSON

// ------------------------------------------------
// 1. DEFINIR EL MODELO DE DATOS (Esquema)
// ------------------------------------------------
const destinoSchema = new mongoose.Schema({
  nombre: String,
  region: String,
  descripcion: String,
  imagen: String, // URL de la imagen
  precio_promedio: Number,
});

const reseñaSchema = new mongoose.Schema({
  destinoId: mongoose.Schema.Types.ObjectId,
  usuario: String,
  comentario: String,
  puntuacion: Number,
  fecha: { type: Date, default: Date.now },
});

const Destino = mongoose.model('Destino', destinoSchema);
const Reseña = mongoose.model('Reseña', reseñaSchema);

// ------------------------------------------------
// 2. CONECTAR A MONGODB ATLAS
// ------------------------------------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB Atlas'))
  .catch((err) => console.error('❌ Error de conexión:', err));

// ------------------------------------------------
// 3. RUTAS O ENDPOINTS (Los que usará el frontend)
// ------------------------------------------------

// Ruta para obtener TODOS los destinos
app.get('/api/destinos', async (req, res) => {
  try {
    const destinos = await Destino.find();
    res.json(destinos);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// Ruta para AGREGAR un destino (solo para pruebas, sin autenticación)
app.post('/api/destinos', async (req, res) => {
  try {
    const nuevoDestino = new Destino(req.body);
    await nuevoDestino.save();
    res.status(201).json(nuevoDestino);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
});

// Ruta para GUARDAR una reseña de un destino
app.post('/api/resenas', async (req, res) => {
  try {
    const nuevaReseña = new Reseña(req.body);
    await nuevaReseña.save();
    res.status(201).json(nuevaReseña);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
});

// Ruta para obtener reseñas de un destino específico
app.get('/api/resenas/:destinoId', async (req, res) => {
  try {
    const reseñas = await Reseña.find({ destinoId: req.params.destinoId });
    res.json(reseñas);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// Iniciar el servidor
// Ruta de prueba para la raíz
app.get('/', (req, res) => {
  res.send('¡Bienvenido al Backend de la App de Turismo! API funcionando correctamente.');
});
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});