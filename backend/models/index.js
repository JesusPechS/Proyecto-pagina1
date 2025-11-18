const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

// 🧩 Crear conexión
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false
  }
);

// 📌 Importar modelos
const UsuarioModel = require('./Usuario');
const RecursoModel = require('./Recurso');
const ValoracionModel = require('./Valoracion');
const TutoriaModel = require('./tutoria');
const MateriaModel = require('./Materias');       // 👈 Asegúrate del nombre
const TutorMateriaModel = require('./TutorMateria');

// 📌 Inicializar modelos
const Usuario = UsuarioModel(sequelize, DataTypes);
const Recurso = RecursoModel(sequelize, DataTypes);
const Valoracion = ValoracionModel(sequelize, DataTypes);
const Tutoria = TutoriaModel(sequelize, DataTypes);
const Materia = MateriaModel(sequelize, DataTypes);
const TutorMateria = TutorMateriaModel(sequelize, DataTypes);

// 📌 Relaciones
Usuario.hasMany(Recurso, { foreignKey: 'id_usuario' });
Recurso.belongsTo(Usuario, { foreignKey: 'id_usuario' });

Usuario.hasMany(Valoracion, { foreignKey: 'id_usuario' });
Valoracion.belongsTo(Usuario, { foreignKey: 'id_usuario' });

Recurso.hasMany(Valoracion, { foreignKey: 'id_recurso' });
Valoracion.belongsTo(Recurso, { foreignKey: 'id_recurso' });

// Tutorías
Usuario.hasMany(Tutoria, { foreignKey: 'id_tutor', as: 'TutoriasImpartidas' });
Usuario.hasMany(Tutoria, { foreignKey: 'id_tutorado', as: 'TutoriasRecibidas' });

Tutoria.belongsTo(Usuario, { foreignKey: 'id_tutor', as: 'Tutor' });
Tutoria.belongsTo(Usuario, { foreignKey: 'id_tutorado', as: 'Tutorado' });

// Materias impartidas por el tutor
Usuario.belongsToMany(Materia, { through: TutorMateria, foreignKey: 'id_tutor' });
Materia.belongsToMany(Usuario, { through: TutorMateria, foreignKey: 'id_materia' });

// 📤 Exportar todo
module.exports = { sequelize, Usuario, Recurso, Valoracion, Tutoria, Materia, TutorMateria };

