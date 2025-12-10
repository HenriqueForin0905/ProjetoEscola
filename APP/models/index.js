const Aluno = require('./aluno');
const Materia = require('./materia');
const Turma = require('./turma');
const Nota = require('./nota');

// Definir associações
Aluno.hasMany(Nota, { foreignKey: 'aluno_id' });
Nota.belongsTo(Aluno, { foreignKey: 'aluno_id' });

Materia.hasMany(Nota, { foreignKey: 'materia_id' });
Nota.belongsTo(Materia, { foreignKey: 'materia_id' });

Turma.hasMany(Aluno, { foreignKey: 'turma_id' });
Aluno.belongsTo(Turma, { foreignKey: 'turma_id' });

module.exports = {
  Aluno,
  Materia,
  Turma,
  Nota,
};
