const WebSocket = require('ws');

class WebSocketServer {
  constructor(httpServer, port = 3001) {
    this.wss = new WebSocket.Server({ port });
    this.clients = new Set();
    this.setupServer();
  }

  setupServer() {
    this.wss.on('connection', (ws) => {
      console.log('[WS] New client connected');
      this.clients.add(ws);

      ws.on('message', (message) => {
        try {
          const data = JSON.parse(message);
          console.log('[WS] Received:', data);
          this.handleMessage(data, ws);
        } catch (err) {
          console.error('[WS] Invalid message:', err);
        }
      });

      ws.on('close', () => {
        console.log('[WS] Client disconnected');
        this.clients.delete(ws);
      });

      ws.on('error', (error) => {
        console.error('[WS] Error:', error);
      });
    });

    console.log('[WS] WebSocket server listening on port 3001');
  }

  handleMessage(data, ws) {
    // Aqui você pode processar mensagens específicas do cliente
    // Por exemplo, subscrever a eventos específicos
  }

  broadcast(message) {
    const payload = JSON.stringify(message);
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    });
  }

  broadcastCreate(resource, data) {
    this.broadcast({
      type: 'create',
      resource,
      data,
    });
  }

  broadcastUpdate(resource, id, data) {
    this.broadcast({
      type: 'update',
      resource,
      id,
      data,
    });
  }

  broadcastDelete(resource, id) {
    this.broadcast({
      type: 'delete',
      resource,
      id,
    });
  }

  broadcastSync(resource) {
    this.broadcast({
      type: 'sync',
      resource,
    });
  }
}

module.exports = WebSocketServer;
