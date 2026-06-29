import { PhysicsValidator, PhysicsManager, PhysicsWorld, PhysicsSettings, Rigidbody, RigidbodyBuilder, Collider, ColliderBuilder } from "../index.js";

describe("PhysicsValidator", () => {
  let validator: PhysicsValidator;

  beforeEach(() => {
    validator = new PhysicsValidator();
  });

  test("should validate uninitialized manager", () => {
    const manager = PhysicsManager.getInstance();
    const result = validator.validateManager(manager);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test("should validate world without id", () => {
    const settings = new PhysicsSettings();
    const world = new PhysicsWorld("", settings);
    const result = validator.validateWorld(world);
    expect(result.valid).toBe(false);
  });

  test("should validate world with no bodies warning", () => {
    const settings = new PhysicsSettings();
    const world = new PhysicsWorld("test", settings);
    const result = validator.validateWorld(world);
    expect(result.valid).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
  });

  test("should validate rigidbody without id", () => {
    const body = new RigidbodyBuilder().build();
    body.id = "";
    const result = validator.validateRigidbody(body);
    expect(result.valid).toBe(false);
  });

  test("should validate dynamic rigidbody with zero mass", () => {
    const body = new RigidbodyBuilder()
      .setType("dynamic")
      .setMass(0)
      .build();
    const result = validator.validateRigidbody(body);
    expect(result.valid).toBe(false);
  });

  test("should validate collider without id", () => {
    const collider = new ColliderBuilder().build();
    collider.id = "";
    const result = validator.validateCollider(collider);
    expect(result.valid).toBe(false);
  });

  test("should validate collider with invalid layer", () => {
    const collider = new ColliderBuilder()
      .setLayer(50)
      .build();
    const result = validator.validateCollider(collider);
    expect(result.valid).toBe(false);
  });

  test("should validate material with invalid friction", () => {
    const material = { id: "test", staticFriction: 2, dynamicFriction: 0.5, restitution: 0.5, frictionCombineMode: "average", restitutionCombineMode: "average" };
    const result = validator.validateMaterial(material);
    expect(result.valid).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
  });
});
