import { describe, it, expect, beforeEach } from "vitest";
import { ReplicationStatistics } from "../../src/replication/ReplicationStatistics.js";

describe("ReplicationStatistics", () => {
  let stats: ReplicationStatistics;

  beforeEach(() => {
    stats = new ReplicationStatistics();
  });

  it("should track entities replicated", () => {
    stats.incrementEntitiesReplicated();
    stats.incrementEntitiesReplicated();
    expect(stats.getEntitiesReplicated()).toBe(2);
  });

  it("should track components replicated", () => {
    stats.incrementComponentsReplicated();
    stats.incrementComponentsReplicated();
    stats.incrementComponentsReplicated();
    expect(stats.getComponentsReplicated()).toBe(3);
  });

  it("should track snapshots sent", () => {
    stats.incrementSnapshotsSent();
    expect(stats.getSnapshotsSent()).toBe(1);
  });

  it("should track snapshots received", () => {
    stats.incrementSnapshotsReceived();
    stats.incrementSnapshotsReceived();
    expect(stats.getSnapshotsReceived()).toBe(2);
  });

  it("should add delta size", () => {
    stats.addDeltaSize(100);
    stats.addDeltaSize(50);
    expect(stats.getDeltaSize()).toBe(150);
  });

  it("should add full size", () => {
    stats.addFullSize(200);
    stats.addFullSize(100);
    expect(stats.getFullSize()).toBe(300);
  });

  it("should add bandwidth used", () => {
    stats.addBandwidthUsed(1000);
    stats.addBandwidthUsed(500);
    expect(stats.getBandwidthUsed()).toBe(1500);
  });

  it("should calculate compression ratio", () => {
    stats.addFullSize(1000);
    stats.addDeltaSize(200);
    const ratio = stats.getCompressionRatio();
    expect(ratio).toBe(0.8);
  });

  it("should return zero compression ratio when full size is zero", () => {
    const ratio = stats.getCompressionRatio();
    expect(ratio).toBe(0);
  });

  it("should reset statistics", () => {
    stats.incrementEntitiesReplicated();
    stats.incrementComponentsReplicated();
    stats.incrementSnapshotsSent();
    stats.incrementSnapshotsReceived();
    stats.addDeltaSize(100);
    stats.addFullSize(200);
    stats.addBandwidthUsed(1000);
    
    stats.reset();
    
    expect(stats.getEntitiesReplicated()).toBe(0);
    expect(stats.getComponentsReplicated()).toBe(0);
    expect(stats.getSnapshotsSent()).toBe(0);
    expect(stats.getSnapshotsReceived()).toBe(0);
    expect(stats.getDeltaSize()).toBe(0);
    expect(stats.getFullSize()).toBe(0);
    expect(stats.getBandwidthUsed()).toBe(0);
  });
});
