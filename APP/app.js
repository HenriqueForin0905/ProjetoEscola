const express = require('express');
const path = require('path');
const logger = require('./middlewares/logger');
const bodyParser = require('body-parser');

// Importar modelos para inicializar
const models = require('./models');

const alunoRoutes = require('./routes/alunoRoutes');
const materiaRoutes = require('./routes/materiaRoutes');
const notaRoutes = require('./routes/notaRoutes');
const turmaRoutes = require('./routes/turmaRoutes');
const WebSocketServer = require('./websocket');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(logger);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Enable CORS for frontend
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Serve frontend static files from APP/frontend
app.use(express.static(path.join(__dirname, 'frontend')));

// Routes
app.use('/api/alunos', alunoRoutes);
app.use('/api/materias', materiaRoutes);
app.use('/api/notas', notaRoutes);
app.use('/api/turmas', turmaRoutes);

// Fallback to index.html for SPA-like behavior (for non-API routes)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Error handler (after routes)
const errorHandler = require('./middlewares/error');
app.use(errorHandler);

// Initialize WebSocket server
const wsServer = new WebSocketServer();
global.wsServer = wsServer;

// Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});