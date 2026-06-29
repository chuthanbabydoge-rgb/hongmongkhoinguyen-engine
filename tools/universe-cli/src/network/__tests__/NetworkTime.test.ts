import { describe, it, expect, beforeEach } from "vitest";
import { NetworkTime } from "../NetworkTime.js";

describe("NetworkTime", () => {
  beforeEach(() => {
    NetworkTime.setClientTime(0);
    NetworkTime.setServerTime(0);
  });

  it("should get server time", () => {
    NetworkTime.setServerTime(100);
    const time = NetworkTime.getServerTime();
    expect(time).toBe(100);
  });

  it("should get client time", () => {
    NetworkTime.setClientTime(50);
    const time = NetworkTime.getClientTime();
    expect(time).toBe(50);
  });

  it("should get time offset", () => {
    NetworkTime.setClientTime(0);
    NetworkTime.setServerTime(100);
    const offset = NetworkTime.getTimeOffset();
    expect(offset).toBe(100);
  });

  it("should set time scale", () => {
    NetworkTime.setTimeScale(2.0);
    expect(NetworkTime.getTimeScale()).toBe(2.0);
  });

  it("should tick network time", () => {
    NetworkTime.setClientTime(0);
    NetworkTime.setServerTime(0);
    NetworkTime.tick(0.016);
    expect(NetworkTime.getClientTime()).toBeGreaterThan(0);
  });

  it("should get network time", () => {
    NetworkTime.setClientTime(50);
    NetworkTime.setServerTime(100);
    const networkTime = NetworkTime.getNetworkTime();
    expect(networkTime).toBe(150);
  });
});
