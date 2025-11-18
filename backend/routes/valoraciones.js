const express = require('express');
const router = express.Router();
const { Valoracion } = require('../models');
const authMiddleware = require('../middleware/auth');

// 🟢 Obtener valoraciones de un recurso
router.get('/:id_recurso', async (req, res) => {
  try {
    const { id_recurso } = req.params;
    const valoraciones = await Valoracion.findAll({ where: { id_recurso } });
    res.json(valoraciones);
  } catch (err) {
    console.error('❌ Error al obtener valoraciones:', err);
    res.status(500).json({ error: 'Error al obtener valoraciones.' });
  }
});

// 🟡 Crear nueva valoración
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { id_recurso, calificacion, comentario } = req.body;
    const id_usuario = req.user.id_usuario;

    if (!id_recurso || !calificacion) {
      return res.status(400).json({ error: 'Faltan datos obligatorios.' });
    }

    const nuevaValoracion = await Valoracion.create({
      id_recurso,
      id_usuario,
      calificacion,
      comentario,
    });

    res.json({ message: 'Valoración registrada con éxito 🎉', valoracion: nuevaValoracion });
  } catch (err) {
    console.error('❌ Error al crear valoración:', err);
    res.status(500).json({ error: 'Error al crear valoración.' });
  }
});

module.exports = router;
