const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database');

class Materia extends Model {}

Materia.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'Materia',
  tableName: 'materias',
  timestamps: false,
});

module.exports = Materia;