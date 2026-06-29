import { describe, it, expect, beforeEach } from "vitest";
import { NetworkStatistics } from "../NetworkStatistics.js";

describe("NetworkStatistics", () => {
  let stats: NetworkStatistics;

  beforeEach(() => {
    stats = new NetworkStatistics();
  });

  it("should initialize with zero values", () => {
    expect(stats.getPacketsSent()).toBe(0);
    expect(stats.getPacketsReceived()).toBe(0);
    expect(stats.getBytesSent()).toBe(0);
    expect(stats.getBytesReceived()).toBe(0);
    expect(stats.getRTT()).toBe(0);
    expect(stats.getJitter()).toBe(0);
    expect(stats.getPacketLoss()).toBe(0);
  });

  it("should track sent packets", () => {
    stats.trackSent("test data");
    expect(stats.getPacketsSent()).toBe(1);
    expect(stats.getBytesSent()).toBeGreaterThan(0);
  });

  it("should track received packets", () => {
    stats.trackReceived("test data");
    expect(stats.getPacketsReceived()).toBe(1);
    expect(stats.getBytesReceived()).toBeGreaterThan(0);
  });

  it("should track broadcast", () => {
    stats.trackBroadcast("test data");
    expect(stats.getPacketsSent()).toBe(1);
  });

  it("should update RTT", () => {
    stats.updateRTT(50);
    expect(stats.getRTT()).toBe(50);
  });

  it("should update jitter", () => {
    stats.updateJitter(10);
    expect(stats.getJitter()).toBe(10);
  });

  it("should update packet loss", () => {
    stats.updatePacketLoss(5);
    expect(stats.getPacketLoss()).toBe(5);
  });

  it("should reset statistics", () => {
    stats.trackSent("test");
    stats.trackReceived("test");
    stats.reset();
    expect(stats.getPacketsSent()).toBe(0);
    expect(stats.getPacketsReceived()).toBe(0);
  });

  it("should get snapshot size", () => {
    stats.trackSnapshot(1024);
    expect(stats.getSnapshotSize()).toBe(1024);
  });

  it("should get replication count", () => {
    stats.trackReplication();
    expect(stats.getReplicationCount()).toBe(1);
  });
});
