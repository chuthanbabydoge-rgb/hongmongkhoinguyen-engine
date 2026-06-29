import { describe, it, expect } from "vitest";
import { SessionManager } from "../../src/network/SessionManager.js";

describe("SessionManager", () => {
  it("should create session manager", () => {
    const manager = new SessionManager();
    expect(manager).toBeDefined();
  });

  it("should create and remove sessions", () => {
    const manager = new SessionManager();
    const session = manager.create("session-1", "user-1", "conn-1");
    expect(session).toBeDefined();
    expect(manager.getCount()).toBe(1);

    const removed = manager.remove("session-1");
    expect(removed).toBe(true);
    expect(manager.getCount()).toBe(0);
  });

  it("should get session by user", () => {
    const manager = new SessionManager();
    manager.create("session-1", "user-1", "conn-1");
    const sessions = manager.getByUserId("user-1");
    expect(sessions.length).toBe(1);
  });

  it("should get session by connection", () => {
    const manager = new SessionManager();
    manager.create("session-1", "user-1", "conn-1");
    const session = manager.getByConnectionId("conn-1");
    expect(session).toBeDefined();
    expect(session?.id).toBe("session-1");
  });
});
