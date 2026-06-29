import { describe, it, expect, beforeEach } from "vitest";
import { MultiplayerStatistics } from "../../src/multiplayer/MultiplayerStatistics.js";

describe("MultiplayerStatistics", () => {
  let stats: MultiplayerStatistics;

  beforeEach(() => {
    stats = new MultiplayerStatistics();
  });

  it("should increment total clients", () => {
    stats.incrementTotalClients();
    expect(stats.getTotalClients()).toBe(1);
  });

  it("should increment total servers", () => {
    stats.incrementTotalServers();
    expect(stats.getTotalServers()).toBe(1);
  });

  it("should increment active connections", () => {
    stats.incrementActiveConnections();
    expect(stats.getActiveConnections()).toBe(1);
  });

  it("should decrement active connections", () => {
    stats.incrementActiveConnections();
    stats.decrementActiveConnections();
    expect(stats.getActiveConnections()).toBe(0);
  });

  it("should increment total RPCs", () => {
    stats.incrementTotalRPCs();
    expect(stats.getTotalRPCs()).toBe(1);
  });

  it("should increment total predictions", () => {
    stats.incrementTotalPredictions();
    expect(stats.getTotalPredictions()).toBe(1);
  });

  it("should increment total rollbacks", () => {
    stats.incrementTotalRollbacks();
    expect(stats.getTotalRollbacks()).toBe(1);
  });

  it("should reset all statistics", () => {
    stats.incrementTotalClients();
    stats.incrementTotalServers();
    stats.incrementActiveConnections();
    stats.incrementTotalRPCs();
    stats.incrementTotalPredictions();
    stats.incrementTotalRollbacks();
    stats.reset();
    expect(stats.getTotalClients()).toBe(0);
    expect(stats.getTotalServers()).toBe(0);
    expect(stats.getActiveConnections()).toBe(0);
    expect(stats.getTotalRPCs()).toBe(0);
    expect(stats.getTotalPredictions()).toBe(0);
    expect(stats.getTotalRollbacks()).toBe(0);
  });
});
