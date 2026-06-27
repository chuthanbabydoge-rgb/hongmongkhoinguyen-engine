const EventEmitter = require('events');

class HongMongKhoiNguyenEngine extends EventEmitter {
  constructor() {
    super();
    this.state = {
      worldLoaded: false,
      activeSessions: 0,
      worldName: 'HongMongKhoiNguyen-Arena',
      tick: 0
    };
    this.sessionIds = [];
    this.sessionQueue = [];
    this.batchSize = 5;
  }

  initialize() {
    this.state.worldLoaded = true;
    console.log('[HongMongKhoiNguyenEngine] initialized world:', this.state.worldName);
    this.emit('initialized', this.state);
  }

  registerSession(sessionId) {
    if (!this.sessionIds.includes(sessionId)) {
      this.sessionIds.push(sessionId);
      this.state.activeSessions = this.sessionIds.length;
      console.log(`[HongMongKhoiNguyenEngine] session registered: ${sessionId}`);
      this.emit('sessionRegistered', sessionId);
    }
  }

  queueSessionRegistration(sessionId) {
    if (!this.sessionQueue.includes(sessionId) && !this.sessionIds.includes(sessionId)) {
      this.sessionQueue.push(sessionId);
      console.log(`[HongMongKhoiNguyenEngine] queued session registration: ${sessionId}`);
    }
  }

  processSessionQueue() {
    const batch = this.sessionQueue.splice(0, this.batchSize);
    if (batch.length === 0) {
      return;
    }
    console.log(`[HongMongKhoiNguyenEngine] processing registration batch: ${batch.length}`);
    batch.forEach((sessionId) => this.registerSession(sessionId));
  }

  tick() {
    this.state.tick += 1;
    this.processSessionQueue();
    console.log(`[HongMongKhoiNguyenEngine] tick=${this.state.tick} activeSessions=${this.state.activeSessions} queued=${this.sessionQueue.length}`);
    this.emit('tick', this.state);
  }

  start() {
    if (!this.state.worldLoaded) {
      this.initialize();
    }
    console.log('[HongMongKhoiNguyenEngine] started');
    this.emit('started', this.state);
  }
}

if (require.main === module) {
  const engine = new HongMongKhoiNguyenEngine();
  engine.start();
  engine.registerSession('player-1');
  setInterval(() => engine.tick(), 3000);
}

module.exports = HongMongKhoiNguyenEngine;
