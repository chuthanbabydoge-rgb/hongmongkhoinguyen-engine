import { describe, it, expect, beforeEach } from "vitest";
import { Seek } from "../../src/ai/Seek.js";
import { Flee } from "../../src/ai/Flee.js";
import { Arrival } from "../../src/ai/Arrival.js";
import { Wander } from "../../src/ai/Wander.js";
import { Agent } from "../../src/ai/Agent.js";

describe("Seek", () => {
  let agent: Agent;
  let seek: Seek;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    agent.speed = 5;
    seek = new Seek(agent, { x: 10, y: 0, z: 0 });
  });

  it("should create seek behavior", () => {
    expect(seek.owner).toBe(agent);
    expect(seek.target).toEqual({ x: 10, y: 0, z: 0 });
  });

  it("should calculate steering force", () => {
    const force = seek.calculate();
    expect(force).toBeDefined();
    expect(typeof force.x).toBe("number");
    expect(typeof force.y).toBe("number");
    expect(typeof force.z).toBe("number");
  });

  it("should set target", () => {
    seek.setTarget({ x: 20, y: 0, z: 0 });
    expect(seek.target).toEqual({ x: 20, y: 0, z: 0 });
  });
});

describe("Flee", () => {
  let agent: Agent;
  let flee: Flee;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    agent.speed = 5;
    flee = new Flee(agent, { x: 10, y: 0, z: 0 }, 10);
  });

  it("should create flee behavior", () => {
    expect(flee.owner).toBe(agent);
    expect(flee.target).toEqual({ x: 10, y: 0, z: 0 });
    expect(flee.panicDistance).toBe(10);
  });

  it("should calculate steering force", () => {
    const force = flee.calculate();
    expect(force).toBeDefined();
  });

  it("should set panic distance", () => {
    flee.setPanicDistance(20);
    expect(flee.getPanicDistance()).toBe(20);
  });
});

describe("Arrival", () => {
  let agent: Agent;
  let arrival: Arrival;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    agent.speed = 5;
    arrival = new Arrival(agent, { x: 10, y: 0, z: 0 }, 5, 0.5);
  });

  it("should create arrival behavior", () => {
    expect(arrival.owner).toBe(agent);
    expect(arrival.target).toEqual({ x: 10, y: 0, z: 0 });
    expect(arrival.slowingDistance).toBe(5);
    expect(arrival.stopDistance).toBe(0.5);
  });

  it("should calculate steering force", () => {
    const force = arrival.calculate();
    expect(force).toBeDefined();
  });

  it("should set slowing distance", () => {
    arrival.setSlowingDistance(10);
    expect(arrival.getSlowingDistance()).toBe(10);
  });
});

describe("Wander", () => {
  let agent: Agent;
  let wander: Wander;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    agent.speed = 5;
    wander = new Wander(agent, 2, 5, 0.5);
  });

  it("should create wander behavior", () => {
    expect(wander.owner).toBe(agent);
    expect(wander.wanderRadius).toBe(2);
    expect(wander.wanderDistance).toBe(5);
    expect(wander.wanderJitter).toBe(0.5);
  });

  it("should calculate steering force", () => {
    const force = wander.calculate();
    expect(force).toBeDefined();
  });

  it("should set wander radius", () => {
    wander.setWanderRadius(3);
    expect(wander.getWanderRadius()).toBe(3);
  });
});
