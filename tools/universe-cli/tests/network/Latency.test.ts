import { describe, it, expect } from "vitest";
import { LatencyMonitor } from "../../src/network/LatencyMonitor.js";
import { PingManager } from "../../src/network/PingManager.js";
import { HeartbeatManager } from "../../src/network/HeartbeatManager.js";

describe("LatencyMonitor", () => {
  it("should create latency monitor", () => {
    const monitor = new LatencyMonitor(100);
    expect(monitor).toBeDefined();
    expect(monitor.getMaxSamples()).toBe(100);
  });

  it("should record latencies", () => {
    const monitor = new LatencyMonitor(100);
    monitor.record(50);
    monitor.record(60);
    monitor.record(70);
    expect(monitor.getCount()).toBe(3);
  });

  it("should calculate average", () => {
    const monitor = new LatencyMonitor(100);
    monitor.record(50);
    monitor.record(60);
    monitor.record(70);
    expect(monitor.getAverage()).toBe(60);
  });

  it("should calculate min and max", () => {
    const monitor = new LatencyMonitor(100);
    monitor.record(50);
    monitor.record(60);
    monitor.record(70);
    expect(monitor.getMin()).toBe(50);
    expect(monitor.getMax()).toBe(70);
  });

  it("should respect max samples", () => {
    const monitor = new LatencyMonitor(3);
    monitor.record(1);
    monitor.record(2);
    monitor.record(3);
    monitor.record(4);
    expect(monitor.getCount()).toBe(3);
  });
});

describe("PingManager", () => {
  it("should create ping manager", () => {
    const manager = new PingManager();
    expect(manager).toBeDefined();
  });

  it("should send ping", () => {
    const manager = new PingManager();
    const sequence = manager.sendPing();
    expect(sequence).toBe(0);
  });

  it("should receive ping", () => {
    const manager = new PingManager();
    const sequence = manager.sendPing();
    const latency = manager.receivePing(sequence);
    expect(latency).toBeGreaterThanOrEqual(0);
  });

  it("should track pending pings", () => {
    const manager = new PingManager();
    manager.sendPing();
    manager.sendPing();
    expect(manager.getPendingCount()).toBe(2);
  });
});

describe("HeartbeatManager", () => {
  it("should create heartbeat manager", () => {
    const manager = new HeartbeatManager(1000, 5000);
    expect(manager).toBeDefined();
    expect(manager.getHeartbeatInterval()).toBe(1000);
    expect(manager.getTimeoutThreshold()).toBe(5000);
  });

  it("should send heartbeat", () => {
    const manager = new HeartbeatManager(1000, 5000);
    manager.sendHeartbeat();
    const timeSince = manager.getTimeSinceLastHeartbeat();
    expect(timeSince).toBeLessThan(100);
  });

  it("should check if should send", () => {
    const manager = new HeartbeatManager(1000, 5000);
    expect(manager.shouldSend()).toBe(false);
  });

  it("should check timeout", () => {
    const manager = new HeartbeatManager(1000, 5000);
    expect(manager.isTimeout()).toBe(false);
  });

  it("should clone", () => {
    const manager = new HeartbeatManager(1000, 5000);
    const cloned = manager.clone();
    expect(cloned.getHeartbeatInterval()).toBe(1000);
  });
});
