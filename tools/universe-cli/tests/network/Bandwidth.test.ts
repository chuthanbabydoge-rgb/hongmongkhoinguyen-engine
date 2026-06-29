import { describe, it, expect } from "vitest";
import { BandwidthManager } from "../../src/network/BandwidthManager.js";

describe("BandwidthManager", () => {
  it("should create bandwidth manager", () => {
    const manager = new BandwidthManager();
    expect(manager).toBeDefined();
  });

  it("should track upload bytes", () => {
    const manager = new BandwidthManager();
    manager.trackUpload(100);
    expect(manager.getCurrentUpload()).toBe(100);
  });

  it("should track download bytes", () => {
    const manager = new BandwidthManager();
    manager.trackDownload(200);
    expect(manager.getCurrentDownload()).toBe(200);
  });

  it("should reset statistics", () => {
    const manager = new BandwidthManager();
    manager.trackUpload(100);
    manager.trackDownload(200);
    manager.reset();
    expect(manager.getCurrentUpload()).toBe(0);
    expect(manager.getCurrentDownload()).toBe(0);
  });
});
