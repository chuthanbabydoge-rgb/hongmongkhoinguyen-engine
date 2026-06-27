const EventEmitter = require('events');

class NetworkEngine extends EventEmitter {
  constructor() {
    super();
    this.connections = new Set();
  }

  connect(clientId) {
    if (!this.connections.has(clientId)) {
      this.connections.add(clientId);
      console.log(`[NetworkEngine] connected client=${clientId}`);
      this.emit('connected', clientId);
    }
  }

  disconnect(clientId) {
    if (this.connections.delete(clientId)) {
      console.log(`[NetworkEngine] disconnected client=${clientId}`);
      this.emit('disconnected', clientId);
    }
  }

  broadcast(message) {
    console.log(`[NetworkEngine] broadcasting to ${this.connections.size} client(s): ${message}`);
    this.emit('broadcast', { message, targets: [...this.connections] });
  }

  receive(clientId, payload) {
    console.log(`[NetworkEngine] received from ${clientId}:`, payload);
    this.emit('message', { clientId, payload });
  }
}

if (require.main === module) {
  const engine = new NetworkEngine();
  engine.connect('demo-client');
  engine.broadcast('Welcome to HongMongKhoiNguyen network.');
  setTimeout(() => engine.receive('demo-client', { action: 'sync' }), 2000);
}

module.exports = NetworkEngine;
