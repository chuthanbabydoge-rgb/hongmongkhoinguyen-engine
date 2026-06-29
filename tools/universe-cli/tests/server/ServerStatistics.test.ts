import { describe, it, expect, beforeEach } from "vitest";
import { ServerStatistics } from "../../src/server/ServerStatistics.js";

describe("ServerStatistics", () => {
  let stats: ServerStatistics;

  beforeEach(() => {
    stats = new ServerStatistics();
  });

  it("should track total servers", () => {
    stats.incrementTotalServers();
    stats.incrementTotalServers();
    expect(stats.getTotalServers()).toBe(2);
  });

  it("should track active servers", () => {
    stats.incrementActiveServers();
    stats.incrementActiveServers();
    stats.decrementActiveServers();
    expect(stats.getActiveServers()).toBe(1);
  });

  it("should add total players", () => {
    stats.addTotalPlayers(50);
    stats.addTotalPlayers(30);
    expect(stats.getTotalPlayers()).toBe(80);
  });

  it("should track total connections", () => {
    stats.incrementTotalConnections();
    stats.incrementTotalConnections();
    expect(stats.getTotalConnections()).toBe(2);
  });

  it("should set and get uptime", () => {
    stats.setUptime(1000);
    expect(stats.getUptime()).toBe(1000);
  });

  it("should set and get memory usage", () => {
    stats.setMemoryUsage(512);
    expect(stats.getMemoryUsage()).toBe(512);
  });

  it("should set and get CPU usage", () => {
    stats.setCpuUsage(75);
    expect(stats.getCpuUsage()).toBe(75);
  });

  it("should reset statistics", () => {
    stats.incrementTotalServers();
    stats.incrementActiveServers();
    stats.addTotalPlayers(50);
    stats.incrementTotalConnections();
    stats.setUptime(1000);
    stats.setMemoryUsage(512);
    stats.setCpuUsage(75);
    
    stats.reset();
    
    expect(stats.getTotalServers()).toBe(0);
    expect(stats.getActiveServers()).toBe(0);
    expect(stats.getTotalPlayers()).toBe(0);
    expect(stats.getTotalConnections()).toBe(0);
    expect(stats.getUptime()).toBe(0);
    expect(stats.getMemoryUsage()).toBe(0);
    expect(stats.getCpuUsage()).toBe(0);
  });
});
