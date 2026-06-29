import { describe, it, expect, beforeEach } from "vitest";
import { PerceptionSystem } from "../../src/ai/PerceptionSystem.js";
import { VisionSensor } from "../../src/ai/VisionSensor.js";
import { HearingSensor } from "../../src/ai/HearingSensor.js";
import { MemorySensor } from "../../src/ai/MemorySensor.js";
import { Agent } from "../../src/ai/Agent.js";

describe("PerceptionSystem", () => {
  let system: PerceptionSystem;
  let agent: Agent;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    system = new PerceptionSystem(agent);
  });

  it("should create perception system", () => {
    expect(system.owner).toBe(agent);
    expect(system.visionSensor).toBe(null);
    expect(system.hearingSensor).toBe(null);
    expect(system.memorySensor).toBe(null);
  });

  it("should set vision sensor", () => {
    const sensor = new VisionSensor(agent, 10, 90);
    system.setVisionSensor(sensor);
    expect(system.getVisionSensor()).toBe(sensor);
  });

  it("should set hearing sensor", () => {
    const sensor = new HearingSensor(agent, 15);
    system.setHearingSensor(sensor);
    expect(system.getHearingSensor()).toBe(sensor);
  });

  it("should set memory sensor", () => {
    const sensor = new MemorySensor(agent, 30);
    system.setMemorySensor(sensor);
    expect(system.getMemorySensor()).toBe(sensor);
  });

  it("should update perception", () => {
    const vision = new VisionSensor(agent, 10, 90);
    system.setVisionSensor(vision);
    expect(() => system.update(0.016)).not.toThrow();
  });
});

describe("VisionSensor", () => {
  let agent: Agent;
  let sensor: VisionSensor;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    sensor = new VisionSensor(agent, 10, 90);
  });

  it("should create vision sensor", () => {
    expect(sensor.owner).toBe(agent);
    expect(sensor.range).toBe(10);
    expect(sensor.fieldOfView).toBe(90);
  });

  it("should detect agent within range", () => {
    const target = new Agent("target-1", "Target Agent");
    target.setPosition(5, 0, 0);
    const detected = sensor.detect(target);
    expect(detected).toBe(true);
  });

  it("should not detect agent outside range", () => {
    const target = new Agent("target-1", "Target Agent");
    target.setPosition(20, 0, 0);
    const detected = sensor.detect(target);
    expect(detected).toBe(false);
  });
});

describe("HearingSensor", () => {
  let agent: Agent;
  let sensor: HearingSensor;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    sensor = new HearingSensor(agent, 15);
  });

  it("should create hearing sensor", () => {
    expect(sensor.owner).toBe(agent);
    expect(sensor.range).toBe(15);
  });

  it("should detect agent within range", () => {
    const target = new Agent("target-1", "Target Agent");
    target.setPosition(10, 0, 0);
    const detected = sensor.detect(target, 1);
    expect(detected).toBe(true);
  });

  it("should not detect agent outside range", () => {
    const target = new Agent("target-1", "Target Agent");
    target.setPosition(20, 0, 0);
    const detected = sensor.detect(target, 1);
    expect(detected).toBe(false);
  });
});

describe("MemorySensor", () => {
  let agent: Agent;
  let sensor: MemorySensor;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    sensor = new MemorySensor(agent, 30);
  });

  it("should create memory sensor", () => {
    expect(sensor.owner).toBe(agent);
    expect(sensor.memoryDuration).toBe(30);
  });

  it("should remember agent", () => {
    const target = new Agent("target-1", "Target Agent");
    sensor.remember(target);
    expect(sensor.getRememberedAgents().length).toBe(1);
  });

  it("should forget agent", () => {
    const target = new Agent("target-1", "Target Agent");
    sensor.remember(target);
    sensor.forget(target);
    expect(sensor.getRememberedAgents().length).toBe(0);
  });
});
