import { describe, it, expect } from "vitest";
import { Client, ClientState } from "../../src/multiplayer/Client.js";

describe("Client", () => {
  it("should create client with default state", () => {
    const client = new Client("client-1", "localhost", 8080);
    expect(client.id).toBe("client-1");
    expect(client.host).toBe("localhost");
    expect(client.port).toBe(8080);
    expect(client.state).toBe(ClientState.Disconnected);
  });

  it("should create client with custom state", () => {
    const client = new Client("client-1", "localhost", 8080, ClientState.Connected);
    expect(client.state).toBe(ClientState.Connected);
  });

  it("should connect and update state", () => {
    const client = new Client("client-1", "localhost", 8080);
    client.connect();
    expect(client.state).toBe(ClientState.Connecting);
  });

  it("should disconnect and update state", () => {
    const client = new Client("client-1", "localhost", 8080, ClientState.Connected);
    client.disconnect();
    expect(client.state).toBe(ClientState.Disconnected);
  });

  it("should set and get ping", () => {
    const client = new Client("client-1", "localhost", 8080);
    client.setPing(50);
    expect(client.getPing()).toBe(50);
  });

  it("should check if connected", () => {
    const client = new Client("client-1", "localhost", 8080);
    expect(client.isConnected()).toBe(false);
    client.setState(ClientState.Connected);
    expect(client.isConnected()).toBe(true);
  });

  it("should clone client", () => {
    const client = new Client("client-1", "localhost", 8080, ClientState.Connected);
    client.setPing(50);
    const cloned = client.clone();
    expect(cloned.id).toBe(client.id);
    expect(cloned.host).toBe(client.host);
    expect(cloned.port).toBe(client.port);
    expect(cloned.state).toBe(client.state);
    expect(cloned.getPing()).toBe(client.getPing());
  });
});
