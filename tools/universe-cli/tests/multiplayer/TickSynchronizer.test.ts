import { describe, it, expect, beforeEach } from "vitest";
import { TickSynchronizer } from "../../src/multiplayer/TickSynchronizer.js";

describe("TickSynchronizer", () => {
  let tickSync: TickSynchronizer;

  beforeEach(() => {
    tickSync = new TickSynchronizer(30);
  });

  it("should have default tick rate", () => {
    expect(tickSync.getTickRate()).toBe(30);
  });

  it("should set tick rate", () => {
    tickSync.setTickRate(60);
    expect(tickSync.getTickRate()).toBe(60);
  });

  it("should start at tick 0", () => {
    expect(tickSync.getCurrentTick()).toBe(0);
  });

  it("should increment tick", () => {
    tickSync.tick();
    expect(tickSync.getCurrentTick()).toBe(1);
  });

  it("should set current tick", () => {
    tickSync.setCurrentTick(100);
    expect(tickSync.getCurrentTick()).toBe(100);
  });

  it("should reset tick", () => {
    tickSync.tick();
    tickSync.tick();
    tickSync.reset();
    expect(tickSync.getCurrentTick()).toBe(0);
  });
});
