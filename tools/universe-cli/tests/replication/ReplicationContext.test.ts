import { describe, it, expect } from "vitest";
import { ReplicationContext } from "../../src/replication/ReplicationContext.js";

describe("ReplicationContext", () => {
  it("should set and get tick rate", () => {
    const context = new ReplicationContext();
    context.setTickRate(60);
    expect(context.getTickRate()).toBe(60);
  });

  it("should set and get snapshot interval", () => {
    const context = new ReplicationContext();
    context.setSnapshotInterval(50);
    expect(context.getSnapshotInterval()).toBe(50);
  });

  it("should set and get delta compression enabled", () => {
    const context = new ReplicationContext();
    context.setDeltaCompressionEnabled(false);
    expect(context.isDeltaCompressionEnabled()).toBe(false);
  });

  it("should set and get interest management enabled", () => {
    const context = new ReplicationContext();
    context.setInterestManagementEnabled(false);
    expect(context.isInterestManagementEnabled()).toBe(false);
  });

  it("should set and get relevance radius", () => {
    const context = new ReplicationContext();
    context.setRelevanceRadius(500);
    expect(context.getRelevanceRadius()).toBe(500);
  });

  it("should clone context", () => {
    const context = new ReplicationContext();
    context.setTickRate(60);
    context.setSnapshotInterval(50);
    context.setDeltaCompressionEnabled(false);
    context.setInterestManagementEnabled(false);
    context.setRelevanceRadius(500);
    
    const cloned = context.clone();
    expect(cloned.getTickRate()).toBe(60);
    expect(cloned.getSnapshotInterval()).toBe(50);
    expect(cloned.isDeltaCompressionEnabled()).toBe(false);
    expect(cloned.isInterestManagementEnabled()).toBe(false);
    expect(cloned.getRelevanceRadius()).toBe(500);
  });
});
