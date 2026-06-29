import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { AudioSDK } from "../AudioSDK.js";
import { AudioManager } from "../AudioManager.js";

describe("AudioSDK", () => {
  let sdk: AudioSDK;

  beforeEach(async () => {
    sdk = AudioSDK.getInstance();
  });

  afterEach(async () => {
    await sdk.shutdown();
  });

  it("should be a singleton", () => {
    const instance1 = AudioSDK.getInstance();
    const instance2 = AudioSDK.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should get manager", () => {
    const manager = sdk.getManager();
    expect(manager).toBeInstanceOf(AudioManager);
  });

  it("should get logger", () => {
    const logger = sdk.getLogger();
    expect(logger).toBeDefined();
  });

  it("should initialize", async () => {
    await sdk.initialize();
    expect(sdk.getManager().isInitialized()).toBe(true);
  });

  it("should shutdown", async () => {
    await sdk.initialize();
    await sdk.shutdown();
    expect(sdk.getManager().isInitialized()).toBe(false);
  });

  it("should return version", () => {
    const version = sdk.getVersion();
    expect(version).toBe("1.0.0");
  });
});
