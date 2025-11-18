\
@echo off
echo Instalando backend...
cd backend
npm install
echo Iniciando backend...
start cmd /k "npm run dev"
timeout /t 3
cd ..\frontend
npm install
echo Frontend instalado. Ejecuta: ng serve
pause
