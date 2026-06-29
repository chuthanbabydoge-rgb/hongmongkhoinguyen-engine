import { PhysicsSettings } from "../index.js";

describe("PhysicsSettings", () => {
  let settings: PhysicsSettings;

  beforeEach(() => {
    settings = new PhysicsSettings();
  });

  test("should have default gravity", () => {
    expect(settings.getGravity()).toEqual([0, -9.81, 0]);
  });

  test("should set gravity", () => {
    settings.setGravity([0, -10, 0]);
    expect(settings.getGravity()).toEqual([0, -10, 0]);
  });

  test("should set solver iterations", () => {
    settings.setSolverIterations(16);
    expect(settings.getSolverIterations()).toBe(16);
  });

  test("should set velocity iterations", () => {
    settings.setVelocityIterations(16);
    expect(settings.getVelocityIterations()).toBe(16);
  });

  test("should set substeps", () => {
    settings.setSubsteps(8);
    expect(settings.getSubsteps()).toBe(8);
  });

  test("should set fixed delta time", () => {
    settings.setFixedDeltaTime(0.01);
    expect(settings.getFixedDeltaTime()).toBe(0.01);
  });

  test("should enable CCD", () => {
    settings.setCCD(true);
    expect(settings.getCCD()).toBe(true);
  });

  test("should enable sleeping", () => {
    settings.setSleeping(true);
    expect(settings.getSleeping()).toBe(true);
  });

  test("should set max bodies", () => {
    settings.setMaxBodies(5000);
    expect(settings.getMaxBodies()).toBe(5000);
  });

  test("should set max contacts", () => {
    settings.setMaxContacts(500);
    expect(settings.getMaxContacts()).toBe(500);
  });

  test("should reset to defaults", () => {
    settings.setGravity([0, -10, 0]);
    settings.reset();
    expect(settings.getGravity()).toEqual([0, -9.81, 0]);
  });
});
