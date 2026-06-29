import { describe, it, expect, beforeEach } from "vitest";
import { RPCManager } from "../../src/multiplayer/RPCManager.js";

describe("RPCManager", () => {
  let rpcManager: RPCManager;

  beforeEach(() => {
    rpcManager = new RPCManager();
  });

  it("should register RPC handler", () => {
    const handler = () => "test";
    rpcManager.registerRPC("testMethod", handler);
    expect(rpcManager.getRegistry().hasMethod("testMethod")).toBe(true);
  });

  it("should unregister RPC handler", () => {
    const handler = () => "test";
    rpcManager.registerRPC("testMethod", handler);
    rpcManager.unregisterRPC("testMethod");
    expect(rpcManager.getRegistry().hasMethod("testMethod")).toBe(false);
  });

  it("should call RPC and return result", async () => {
    const handler = (arg: string) => `Hello ${arg}`;
    rpcManager.registerRPC("greet", handler);
    const result = await rpcManager.callRPC("greet", ["World"]);
    expect(result).toBe("Hello World");
  });

  it("should throw error for unknown RPC method", async () => {
    await expect(rpcManager.callRPC("unknown", [])).rejects.toThrow();
  });

  it("should provide access to registry", () => {
    const registry = rpcManager.getRegistry();
    expect(registry).toBeDefined();
  });

  it("should provide access to serializer", () => {
    const serializer = rpcManager.getSerializer();
    expect(serializer).toBeDefined();
  });
});
