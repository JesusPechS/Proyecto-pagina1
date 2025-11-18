// models/Usuario.js
module.exports = (sequelize, DataTypes) => {
  const Usuario = sequelize.define('Usuario', {
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    correo: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(255), // aquí guardaremos el hash de bcrypt
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM('estudiante', 'docente', 'admin'),
      allowNull: false,
      defaultValue: 'estudiante',
    },
    verificado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false, // cambiarás esto a true si el admin lo aprueba
    },
  }, {
    tableName: 'usuarios',
    timestamps: false, // si no usas createdAt / updatedAt
  });

  return Usuario;
};
