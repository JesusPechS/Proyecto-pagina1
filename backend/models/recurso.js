// backend/models/Recurso.js
module.exports = (sequelize, DataTypes) => {
  const Recurso = sequelize.define('Recurso', {
    id_recurso: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    tipo: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    archivo: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    enlace: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    creado_por: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: true,
    }
  }, {
    tableName: 'recursos',
    timestamps: true, // usa createdAt y updatedAt
  });

  return Recurso;
};
