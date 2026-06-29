export class Session {
  id: string;
  userId: string;
  connectionId: string;
  createdAt: number;
  lastActive: number;
  data: Map<string, unknown>;
  enabled: boolean;

  constructor(id: string, userId: string, connectionId: string) {
    this.id = id;
    this.userId = userId;
    this.connectionId = connectionId;
    this.createdAt = Date.now();
    this.lastActive = Date.now();
    this.data = new Map();
    this.enabled = true;
  }

  updateLastActive(): void {
    this.lastActive = Date.now();
  }

  getLastActive(): number {
    return this.lastActive;
  }

  getAge(): number {
    return Date.now() - this.createdAt;
  }

  set(key: string, value: unknown): void {
    this.data.set(key, value);
  }

  get(key: string): unknown {
    return this.data.get(key);
  }

  has(key: string): boolean {
    return this.data.has(key);
  }

  remove(key: string): boolean {
    return this.data.delete(key);
  }

  clear(): void {
    this.data.clear();
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): Session {
    const session = new Session(this.id, this.userId, this.connectionId);
    session.createdAt = this.createdAt;
    session.lastActive = this.lastActive;
    session.data = new Map(this.data);
    session.enabled = this.enabled;
    return session;
  }
}
