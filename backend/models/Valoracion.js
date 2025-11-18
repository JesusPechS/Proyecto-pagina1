// models/Valoracion.js
module.exports = (sequelize, DataTypes) => {
  const Valoracion = sequelize.define('Valoracion', {
    id_valoracion: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    id_recurso: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    id_tutoria: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    calificacion: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5
      }
    },
    comentario: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'valoraciones',
    timestamps: false
  });

  return Valoracion;
};
