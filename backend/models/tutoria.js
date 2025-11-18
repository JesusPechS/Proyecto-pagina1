module.exports = (sequelize, DataTypes) => {
  const Tutoria = sequelize.define('Tutoria', {
    id_tutoria: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_tutor: DataTypes.INTEGER,
    id_tutorado: DataTypes.INTEGER,
    id_materia: DataTypes.INTEGER,
    descripcion: DataTypes.TEXT,
    fecha: DataTypes.DATEONLY,
    hora: DataTypes.TIME,
    modalidad: {
      type: DataTypes.ENUM('presencial', 'online'),
      defaultValue: 'online'
    },
    estado: {
      type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada', 'completada'),
      defaultValue: 'pendiente'
    },
    enlace_videollamada: DataTypes.STRING
  }, {
    tableName: 'tutorias',
    timestamps: false
  });

  return Tutoria;
};
