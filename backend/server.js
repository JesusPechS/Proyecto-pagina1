// 🧩 1️⃣ Cargar variables de entorno
require('dotenv').config();

// 🧩 2️⃣ Importar dependencias
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');

// 🧩 3️⃣ Importar rutas (IMPORTANTE: esto va antes de crear app)
const authRoutes = require('./routes/auth');
const recursosRoutes = require('./routes/recursos');
const valoracionesRoutes = require('./routes/valoraciones'); // 👈 Aquí agregas la nueva ruta
const tutoriasRoutes = require('./routes/tutorias');
const tutoresRoutes = require('./routes/tutores');


// 🧩 4️⃣ Inicializar la app de Express
const app = express();

// 🧱 5️⃣ Middlewares globales
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 📂 6️⃣ Servir archivos subidos (PDF, imágenes, etc.)
app.use('/uploads', express.static('uploads'));

// 🚀 7️⃣ Registrar rutas API
// Todas las rutas deben ir DESPUÉS de inicializar "app"
app.use('/api', authRoutes);
app.use('/api/recursos', recursosRoutes);
app.use('/api/valoraciones', valoracionesRoutes); // 👈 Aquí también
app.use('/api/tutorias', tutoriasRoutes);
const materiasRoutes = require('./routes/materias');
const tutorMateriasRoutes = require('./routes/tutorMaterias');
app.use('/api/tutores', tutoresRoutes);
app.use('/api/tutor-materias', tutorMateriasRoutes);

// 🔌 8️⃣ Puerto y conexión con la BD
const PORT = process.env.PORT || 4000;

sequelize.authenticate()
  .then(() => {
    console.log('✅ Conectado a la base de datos');
    app.listen(PORT, () => console.log(`🚀 Servidor backend en http://localhost:${PORT}`));
  })
  .catch((err) => console.error('❌ Error de conexión a la base de datos:', err));
