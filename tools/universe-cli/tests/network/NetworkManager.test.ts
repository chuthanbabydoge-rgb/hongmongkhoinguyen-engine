import { describe, it, expect, beforeEach } from "vitest";
import { NetworkManager } from "../../src/network/NetworkManager.js";

describe("NetworkManager", () => {
  let manager: NetworkManager;

  beforeEach(() => {
    manager = NetworkManager.getInstance();
  });

  it("should create NetworkManager", () => {
    expect(manager).toBeDefined();
  });

  it("should be singleton", () => {
    const manager2 = NetworkManager.getInstance();
    expect(manager).toBe(manager2);
  });

  it("should have initial state", () => {
    expect(manager).toBeDefined();
  });
});
