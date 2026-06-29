import { BaseLifecycle, LifecycleStatus } from "./lifecycle/Lifecycle.js";

export interface HongMongKhoiNguyenEngineState {
  worldLoaded: boolean;
  activeSessions: number;
  worldName: string;
  tick: number;
}

export class HongMongKhoiNguyenEngine extends BaseLifecycle {
  private engineState: HongMongKhoiNguyenEngineState;
  private sessionIds: string[];
  private sessionQueue: string[];
  private batchSize: number;

  constructor() {
    super();
    this.engineState = {
      worldLoaded: false,
      activeSessions: 0,
      worldName: 'HongMongKhoiNguyen-Arena',
      tick: 0
    };
    this.sessionIds = [];
    this.sessionQueue = [];
    this.batchSize = 5;
    this.emit('lifecycleCreated');
  }

  async initialize(): Promise<void> {
    this.setState("initializing");
    this.engineState.worldLoaded = true;
    console.log('[HongMongKhoiNguyenEngine] initialized world:', this.engineState.worldName);
    this.emit('initialized', this.engineState);
    this.setState("created");
  }

  async load(...args: unknown[]): Promise<void> {
    this.setState("loading");
    console.log('[HongMongKhoiNguyenEngine] loading...');
    this.setState("loaded");
  }

  async start(): Promise<void> {
    this.setState("starting");
    if (!this.engineState.worldLoaded) {
      await this.initialize();
    }
    console.log('[HongMongKhoiNguyenEngine] started');
    this.emit('started', this.engineState);
    this.emit('lifecycleStarted');
    this.setState("running");
  }

  async stop(): Promise<void> {
    this.setState("stopping");
    console.log('[HongMongKhoiNguyenEngine] stopped');
    this.emit('lifecycleStopped');
    this.setState("stopped");
  }

  async restart(): Promise<void> {
    this.setState("restarting");
    await this.stop();
    await this.start();
  }

  async destroy(): Promise<void> {
    this.setState("destroyed");
    this.sessionIds = [];
    this.sessionQueue = [];
    this.engineState.worldLoaded = false;
    this.engineState.activeSessions = 0;
    this.engineState.tick = 0;
    console.log('[HongMongKhoiNguyenEngine] destroyed');
    this.emit('lifecycleDestroyed');
  }

  registerSession(sessionId: string): void {
    if (!this.sessionIds.includes(sessionId)) {
      this.sessionIds.push(sessionId);
      this.engineState.activeSessions = this.sessionIds.length;
      console.log(`[HongMongKhoiNguyenEngine] session registered: ${sessionId}`);
      this.emit('sessionRegistered', sessionId);
    }
  }

  queueSessionRegistration(sessionId: string): void {
    if (!this.sessionQueue.includes(sessionId) && !this.sessionIds.includes(sessionId)) {
      this.sessionQueue.push(sessionId);
      console.log(`[HongMongKhoiNguyenEngine] queued session registration: ${sessionId}`);
    }
  }

  processSessionQueue(): void {
    const batch = this.sessionQueue.splice(0, this.batchSize);
    if (batch.length === 0) {
      return;
    }
    console.log(`[HongMongKhoiNguyenEngine] processing registration batch: ${batch.length}`);
    batch.forEach((sessionId) => this.registerSession(sessionId));
  }

  tick(): void {
    this.engineState.tick += 1;
    this.processSessionQueue();
    console.log(`[HongMongKhoiNguyenEngine] tick=${this.engineState.tick} activeSessions=${this.engineState.activeSessions} queued=${this.sessionQueue.length}`);
    this.emit('tick', this.engineState);
  }

  getStatus(): HongMongKhoiNguyenEngineState {
    return { ...this.engineState };
  }

  status(): LifecycleStatus {
    return {
      state: super.status().state,
      lastError: undefined
    };
  }
}

if (require.main === module) {
  const engine = new HongMongKhoiNguyenEngine();
  engine.start().then(() => {
    engine.registerSession('player-1');
    setInterval(() => engine.tick(), 3000);
  });
}

export default HongMongKhoiNguyenEngine;
