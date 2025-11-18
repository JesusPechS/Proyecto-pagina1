const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Recurso } = require('../models');
const authenticateToken = require('../middleware/auth'); // 🔒 Importar middleware

// 📁 Configuración de Multer para subir archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// 🟢 Obtener todos los recursos (Público)
router.get('/', async (req, res) => {
  try {
    const recursos = await Recurso.findAll({ order: [['id_recurso', 'DESC']] });
    res.json(recursos);
  } catch (err) {
    console.error('❌ Error al obtener recursos:', err);
    res.status(500).json({ error: 'Error al obtener recursos' });
  }
});

// 🟢 Subir nuevo recurso (Protegido)
router.post('/', authenticateToken, upload.single('archivo'), async (req, res) => {
  try {
    const { titulo, descripcion, tipo, enlace } = req.body;
    const archivo = req.file ? req.file.filename : null;
    const creado_por = req.user?.nombre || 'admin'; // Obtenido del token

    if (!titulo || !descripcion) {
      return res.status(400).json({ error: 'El título y la descripción son obligatorios.' });
    }

    const nuevoRecurso = await Recurso.create({
      titulo,
      descripcion,
      tipo: tipo || (archivo ? 'Archivo' : 'Enlace'),
      archivo,
      enlace,
      creado_por
    });

    res.json({ message: '✅ Recurso subido correctamente', recurso: nuevoRecurso });
  } catch (err) {
    console.error('❌ Error al subir recurso:', err);
    res.status(500).json({ error: 'Error al subir recurso' });
  }
});

// 🟡 Editar recurso (Protegido)
router.put('/:id', authenticateToken, upload.single('archivo'), async (req, res) => {
  try {
    const { id } = req.params;
    const recurso = await Recurso.findByPk(id);

    if (!recurso) {
      return res.status(404).json({ error: 'Recurso no encontrado' });
    }

    const { titulo, descripcion, tipo, enlace } = req.body;
    const archivo = req.file ? req.file.filename : recurso.archivo;

    await recurso.update({
      titulo: titulo || recurso.titulo,
      descripcion: descripcion || recurso.descripcion,
      tipo: tipo || recurso.tipo,
      enlace: enlace || recurso.enlace,
      archivo
    });

    res.json({ message: '✏️ Recurso actualizado correctamente', recurso });
  } catch (err) {
    console.error('❌ Error al editar recurso:', err);
    res.status(500).json({ error: 'Error al editar recurso' });
  }
});

// 🟠 Eliminar recurso (Protegido)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const recurso = await Recurso.findByPk(id);

    if (!recurso) {
      return res.status(404).json({ error: 'Recurso no encontrado' });
    }

    // 🗑️ Eliminar el archivo físico si existe
    if (recurso.archivo) {
      const filePath = path.join(__dirname, '..', 'uploads', recurso.archivo);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await recurso.destroy();
    res.json({ message: '🗑️ Recurso eliminado correctamente' });
  } catch (err) {
    console.error('❌ Error al eliminar recurso:', err);
    res.status(500).json({ error: 'Error al eliminar recurso' });
  }
});

module.exports = router;
