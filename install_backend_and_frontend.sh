#!/bin/bash
echo "Instalando backend..."
cd backend
npm install
echo "Iniciando backend (en otra terminal ejecuta: npm run dev)..."
echo "Instalando frontend..."
cd ../frontend
npm install
echo "Instalación completa. Ejecuta 'ng serve' dentro de frontend para levantar la app."
