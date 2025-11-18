const express = require('express');
const router = express.Router();
const { Usuario, TutorMateria, Materia } = require('../models');
const verifyToken = require('../middleware/auth');

// 📌 Obtener materias que imparte un tutor
router.get('/:id_tutor', async (req, res) => {
  try {
    const materias = await TutorMateria.findAll({
      where: { id_tutor: req.params.id_tutor },
      include: [{ model: Materia }]
    });

    res.json(materias.map(tm => tm.Materia)); // <- CORREGIDO
  } catch (error) {
    console.error('❌ Error al obtener materias del tutor:', error);
    res.status(500).json({ error: 'Error al obtener materias del tutor.' });
  }
});

// 📌 Obtener todos los tutores con sus materias
router.get('/', async (req, res) => {
  try {
    const tutores = await Usuario.findAll({
      where: { tipo: 'tutor' },
      attributes: ['id_usuario', 'nombre', 'correo'],
      include: [
        {
          model: Materia,
          through: { attributes: [] }, // No mostrar tabla intermedia
          attributes: ['id_materia', 'nombre']
        }
      ]
    });

    res.json(tutores);
  } catch (error) {
    console.error('❌ Error al obtener tutores:', error);
    res.status(500).json({ error: 'Error al obtener tutores.' });
  }
});

// ➕ Registrar una materia para un tutor
router.post('/', verifyToken, async (req, res) => {
  try {
    const { id_tutor, id_materia } = req.body;
    await TutorMateria.create({ id_tutor, id_materia });

    res.status(201).json({ message: 'Materia asignada al tutor.' });
  } catch (error) {
    console.error('❌ Error al asignar materia:', error);
    res.status(500).json({ error: 'No se pudo asignar la materia.' });
  }
});

// ❌ Eliminar materia asignada
router.delete('/', verifyToken, async (req, res) => {
  try {
    const { id_tutor, id_materia } = req.body;

    await TutorMateria.destroy({ 
      where: { id_tutor, id_materia }
    });

    res.json({ message: 'Materia removida correctamente.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al remover materia.' });
  }
});

module.exports = router;
