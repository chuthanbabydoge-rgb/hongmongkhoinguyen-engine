import { describe, it, expect } from "vitest";
import { Server, ServerType, ServerStatus } from "../../src/server/Server.js";

describe("Server", () => {
  it("should create server with defaults", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    expect(server.id).toBe("server-1");
    expect(server.type).toBe(ServerType.World);
    expect(server.host).toBe("localhost");
    expect(server.port).toBe(8080);
    expect(server.status).toBe(ServerStatus.Stopped);
    expect(server.playerCount).toBe(0);
    expect(server.maxPlayers).toBe(100);
  });

  it("should start server", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    server.start();
    expect(server.status).toBe(ServerStatus.Starting);
  });

  it("should stop server", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    server.stop();
    expect(server.status).toBe(ServerStatus.Stopping);
  });

  it("should add player", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080, 10);
    server.addPlayer();
    expect(server.playerCount).toBe(1);
  });

  it("should not exceed max players", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080, 2);
    server.addPlayer();
    server.addPlayer();
    server.addPlayer();
    expect(server.playerCount).toBe(2);
  });

  it("should remove player", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    server.addPlayer();
    server.removePlayer();
    expect(server.playerCount).toBe(0);
  });

  it("should check if full", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080, 1);
    server.addPlayer();
    expect(server.isFull()).toBe(true);
  });

  it("should clone server", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    server.start();
    server.addPlayer();
    const cloned = server.clone();
    expect(cloned.id).toBe(server.id);
    expect(cloned.type).toBe(server.type);
    expect(cloned.playerCount).toBe(server.playerCount);
  });
});
