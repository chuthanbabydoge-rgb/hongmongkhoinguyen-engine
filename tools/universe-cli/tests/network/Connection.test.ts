import { describe, it, expect } from "vitest";
import { ConnectionPool } from "../../src/network/ConnectionPool.js";

describe("Connection", () => {
  it("should create connection pool", () => {
    const pool = new ConnectionPool(10);
    expect(pool).toBeDefined();
    expect(pool.getMaxConnections()).toBe(10);
  });

  it("should add and remove connections", () => {
    const pool = new ConnectionPool(10);
    const mockConnection = { id: "conn-1" } as any;
    
    const added = pool.add(mockConnection);
    expect(added).toBe(true);
    expect(pool.getCount()).toBe(1);

    const removed = pool.remove("conn-1");
    expect(removed).toBe(true);
    expect(pool.getCount()).toBe(0);
  });

  it("should respect max connections", () => {
    const pool = new ConnectionPool(2);
    const mockConnection1 = { id: "conn-1" } as any;
    const mockConnection2 = { id: "conn-2" } as any;
    const mockConnection3 = { id: "conn-3" } as any;

    pool.add(mockConnection1);
    pool.add(mockConnection2);
    const added = pool.add(mockConnection3);

    expect(added).toBe(false);
    expect(pool.getCount()).toBe(2);
  });
});
