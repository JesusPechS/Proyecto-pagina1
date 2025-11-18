const express = require('express');
const router = express.Router();
const { Usuario } = require('../models');

// Obtener todos los tutores (usuarios tipo docente)
router.get('/', async (req, res) => {
  try {
    const tutores = await Usuario.findAll({
      where: { tipo: 'docente' },
      attributes: ['id_usuario', 'nombre', 'correo']
    });

    res.json(tutores);
  } catch (error) {
    console.error('Error al obtener tutores:', error);
    res.status(500).json({ error: 'Error al obtener tutores' });
  }
});

module.exports = router;
