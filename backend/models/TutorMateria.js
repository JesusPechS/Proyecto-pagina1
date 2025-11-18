module.exports = (sequelize, DataTypes) => {
  const TutorMateria = sequelize.define('TutorMateria', {
    id_tutor: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    id_materia: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    }
  }, {
    tableName: 'tutor_materia',
    timestamps: false
  });

  return TutorMateria;
};
