import { PhysicsWorld, PhysicsSettings, Rigidbody, Collider, RigidbodyBuilder, ColliderBuilder } from "../index.js";

describe("PhysicsWorld", () => {
  let world: PhysicsWorld;
  let settings: PhysicsSettings;

  beforeEach(() => {
    settings = new PhysicsSettings();
    world = new PhysicsWorld("test-world", settings);
  });

  test("should create world with id", () => {
    expect(world.id).toBe("test-world");
  });

  test("should set and get gravity", () => {
    world.setGravity([0, -10, 0]);
    expect(world.getGravity()).toEqual([0, -10, 0]);
  });

  test("should add and remove body", () => {
    const body = new RigidbodyBuilder().build();
    world.addBody(body);
    expect(world.getBodies().length).toBe(1);
    world.removeBody(body.id);
    expect(world.getBodies().length).toBe(0);
  });

  test("should add and remove collider", () => {
    const collider = new ColliderBuilder().build();
    world.addCollider(collider);
    expect(world.getColliders().length).toBe(1);
    world.removeCollider(collider.id);
    expect(world.getColliders().length).toBe(0);
  });

  test("should step simulation", () => {
    const body = new RigidbodyBuilder().build();
    world.addBody(body);
    expect(() => world.step(0.016)).not.toThrow();
  });

  test("should enable and disable sleeping", () => {
    world.enableSleeping(true);
    expect(() => world.step(0.016)).not.toThrow();
    world.enableSleeping(false);
  });

  test("should enable and disable CCD", () => {
    world.enableCCD(true);
    world.enableCCD(false);
  });

  test("should wake up and sleep body", () => {
    const body = new RigidbodyBuilder().build();
    world.addBody(body);
    expect(() => {
      world.wakeUp(body.id);
      world.sleep(body.id);
    }).not.toThrow();
  });
});
