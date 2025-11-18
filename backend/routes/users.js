const express = require('express');
const router = express.Router();
const db = require('../config/db'); // tu conexión MySQL

// Ruta para registrar usuario
router.post('/register', (req, res) => {
  const { nombre, correo, password, tipo } = req.body;

  if (!nombre || !correo || !password || !tipo) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const sql = 'INSERT INTO usuarios (nombre, correo, password, tipo) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, correo, password, tipo], (err, result) => {
    if (err) {
      console.error('❌ Error al registrar:', err);
      return res.status(500).json({ error: 'Error al registrar el usuario' });
    }

    res.json({ message: '✅ Usuario registrado exitosamente' });
  });
});

module.exports = router;

