const sequelize = require('./database');
const models = require('./models');

const RETRIES = 30;
const INTERVAL = 2000; // 2s

async function waitForDb() {
  let attempt = 0;
  while (attempt < RETRIES) {
    try {
      await sequelize.authenticate();
      console.log('Database connection established');
      return;
    } catch (err) {
      attempt++;
      console.log(`Database not ready (attempt ${attempt}/${RETRIES}). Retrying in ${INTERVAL}ms...`);
      await new Promise(r => setTimeout(r, INTERVAL));
    }
  }
  throw new Error('Unable to connect to the database after multiple attempts');
}

async function start() {
  try {
    await waitForDb();

    console.log('Synchronizing database...');
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');

    // Start the app (this will execute APP/app.js which calls app.listen)
    require('./app');
  } catch (err) {
    console.error('Failed to start application:', err);
    process.exit(1);
  }
}

start();
