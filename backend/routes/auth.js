const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');
require('dotenv').config();

// 🟢 Registro de usuario
router.post('/register', async (req, res) => {
  try {
    const { nombre, correo, password, tipo } = req.body;

    // Validar datos
    if (!nombre || !correo || !password || !tipo) {
      return res.status(400).json({ error: 'Faltan datos obligatorios.' });
    }

    // Verificar si ya existe el correo
    const existe = await Usuario.findOne({ where: { correo } });
    if (existe) {
      return res.status(400).json({ error: 'El correo ya está registrado.' });
    }

    // 🔐 Encriptar contraseña
    const hash = await bcrypt.hash(password, 10);

    // Crear usuario
    const usuario = await Usuario.create({
      nombre,
      correo,
      password: hash, // asegúrate de que tu modelo tenga "password"
      tipo,
    });

    console.log(`✅ Usuario registrado: ${usuario.nombre} (${usuario.correo})`);

    res.json({
      message: 'Usuario registrado con éxito 🎉',
      usuario: { id: usuario.id_usuario, nombre: usuario.nombre, correo: usuario.correo },
    });
  } catch (err) {
    console.error('❌ Error al registrar usuario:', err);
    res.status(500).json({ error: 'Error interno al registrar usuario.' });
  }
});

// 🟡 Login
router.post('/login', async (req, res) => {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({ message: 'Correo y contraseña son obligatorios.' });
    }

    const user = await Usuario.findOne({ where: { correo } });

    if (!user) {
      return res.status(400).json({ message: 'Credenciales inválidas.' });
    }

    // ✅ Cambiado "user.contraseña" por "user.password"
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Credenciales inválidas.' });
    }

    const payload = {
      id_usuario: user.id_usuario,
      nombre: user.nombre,
      correo: user.correo,
      tipo: user.tipo,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });

    console.log(`🔓 Usuario inició sesión: ${user.correo}`);

    res.json({
      message: 'Inicio de sesión exitoso ✅',
      usuario: payload,
      token,
    });
  } catch (err) {
    console.error('❌ Error en login:', err);
    res.status(500).json({ message: 'Error interno al iniciar sesión.' });
  }
});

module.exports = router;
