const sequelize = require('./database');
const models = require('./models');

async function syncDatabase() {
  try {
    console.log('Sincronizando banco de dados...');
    
    // Sincronizar todos os modelos
    await sequelize.sync({ alter: true });
    
    console.log('✓ Banco de dados sincronizado com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Erro ao sincronizar banco de dados:', error);
    process.exit(1);
  }
}

syncDatabase();
