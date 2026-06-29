import { Session } from "./Session.js";

export class SessionManager {
  private sessions: Map<string, Session> = new Map();
  private userSessions: Map<string, Set<string>> = new Map();
  private connectionSessions: Map<string, string> = new Map();
  private sessionTimeout: number;
  private enabled: boolean;

  constructor(sessionTimeout: number = 300000) {
    this.sessionTimeout = sessionTimeout;
    this.enabled = true;
  }

  create(id: string, userId: string, connectionId: string): Session {
    const session = new Session(id, userId, connectionId);
    this.sessions.set(id, session);
    
    if (!this.userSessions.has(userId)) {
      this.userSessions.set(userId, new Set());
    }
    this.userSessions.get(userId)!.add(id);
    this.connectionSessions.set(connectionId, id);
    
    return session;
  }

  remove(id: string): boolean {
    const session = this.sessions.get(id);
    if (!session) {
      return false;
    }
    
    this.sessions.delete(id);
    
    const userSessions = this.userSessions.get(session.userId);
    if (userSessions) {
      userSessions.delete(id);
      if (userSessions.size === 0) {
        this.userSessions.delete(session.userId);
      }
    }
    
    this.connectionSessions.delete(session.connectionId);
    return true;
  }

  get(id: string): Session | undefined {
    return this.sessions.get(id);
  }

  getByUserId(userId: string): Session[] {
    const sessionIds = this.userSessions.get(userId);
    if (!sessionIds) {
      return [];
    }
    return Array.from(sessionIds)
      .map(id => this.sessions.get(id))
      .filter((s): s is Session => s !== undefined);
  }

  getByConnectionId(connectionId: string): Session | undefined {
    const sessionId = this.connectionSessions.get(connectionId);
    if (!sessionId) {
      return undefined;
    }
    return this.sessions.get(sessionId);
  }

  getAll(): Session[] {
    return Array.from(this.sessions.values());
  }

  getCount(): number {
    return this.sessions.size;
  }

  update(id: string): void {
    const session = this.sessions.get(id);
    if (session) {
      session.updateLastActive();
    }
  }

  cleanup(): number {
    const now = Date.now();
    let removed = 0;
    
    for (const [id, session] of this.sessions) {
      if (now - session.lastActive > this.sessionTimeout) {
        this.remove(id);
        removed++;
      }
    }
    
    return removed;
  }

  setSessionTimeout(timeout: number): void {
    this.sessionTimeout = timeout;
  }

  getSessionTimeout(): number {
    return this.sessionTimeout;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clear(): void {
    this.sessions.clear();
    this.userSessions.clear();
    this.connectionSessions.clear();
  }

  clone(): SessionManager {
    const manager = new SessionManager(this.sessionTimeout);
    manager.enabled = this.enabled;
    return manager;
  }
}
