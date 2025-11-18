const express = require('express');
const router = express.Router();
const { Materia } = require('../models');

// Obtener todas las materias
router.get('/', async (req, res) => {
  try {
    const materias = await Materia.findAll();
    res.json(materias);
  } catch (error) {
    console.error('❌ Error al obtener materias:', error);
    res.status(500).json({ error: 'Error al obtener materias.' });
  }
});

module.exports = router;
