export class DatabaseSync {
  private connected: boolean;
  private syncInterval: number;
  private lastSync: number;

  constructor(syncInterval: number = 30000) {
    this.connected = false;
    this.syncInterval = syncInterval;
    this.lastSync = 0;
  }

  connect(): void {
    this.connected = true;
    console.log("Database connected");
  }

  disconnect(): void {
    this.connected = false;
    console.log("Database disconnected");
  }

  isConnected(): boolean {
    return this.connected;
  }

  setSyncInterval(interval: number): void {
    this.syncInterval = interval;
  }

  getSyncInterval(): number {
    return this.syncInterval;
  }

  sync(data: any): void {
    if (!this.connected) {
      return;
    }
    this.lastSync = Date.now();
    console.log("Syncing data to database:", data);
  }

  getLastSyncTime(): number {
    return this.lastSync;
  }

  shouldSync(): boolean {
    const now = Date.now();
    return this.connected && (now - this.lastSync) >= this.syncInterval;
  }

  clone(): DatabaseSync {
    const sync = new DatabaseSync(this.syncInterval);
    if (this.connected) {
      sync.connect();
    }
    return sync;
  }
}
