const express = require('express');
const router = express.Router();
const { Tutoria } = require('../models');
const verifyToken = require('../middleware/auth');

// 📅 Obtener todas las tutorías
router.get('/', async (req, res) => {
  try {
    const tutorias = await Tutoria.findAll();
    res.json(tutorias);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las tutorías.' });
  }
});

// 🧑‍🏫 Crear una nueva tutoría
router.post('/', verifyToken, async (req, res) => {
  try {
    const { id_tutor, id_tutorado, id_materia, descripcion, fecha, hora, modalidad, enlace_videollamada } = req.body;

    const nuevaTutoria = await Tutoria.create({
      id_tutor,
      id_tutorado,
      id_materia,
      descripcion,
      fecha,
      hora,
      modalidad,
      enlace_videollamada,
    });

    res.status(201).json({ message: 'Tutoría creada con éxito', tutoria: nuevaTutoria });
  } catch (error) {
    console.error('❌ Error al crear tutoría:', error);
    res.status(500).json({ error: 'No se pudo crear la tutoría.' });
  }
});

// 🔄 Actualizar estado de una tutoría
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { estado } = req.body;
    await Tutoria.update({ estado }, { where: { id_tutoria: req.params.id } });
    res.json({ message: 'Estado actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tutoría.' });
  }
});

// ❌ Eliminar tutoría
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await Tutoria.destroy({ where: { id_tutoria: req.params.id } });
    res.json({ message: 'Tutoría eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tutoría.' });
  }
});

module.exports = router;
