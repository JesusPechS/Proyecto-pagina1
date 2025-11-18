module.exports = (sequelize, DataTypes) => {
  const Materia = sequelize.define('Materia', {
    id_materia: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'materias',
    timestamps: false
  });

  return Materia;
};
