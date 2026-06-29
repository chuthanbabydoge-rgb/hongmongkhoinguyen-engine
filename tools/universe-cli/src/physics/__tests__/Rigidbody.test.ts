import { Rigidbody, RigidbodyBuilder, RigidbodyUtils, RigidbodyType } from "../index.js";

describe("Rigidbody", () => {
  test("should create rigidbody with builder", () => {
    const body = new RigidbodyBuilder()
      .setType(RigidbodyType.Dynamic)
      .setMass(10)
      .build();
    expect(body.type).toBe(RigidbodyType.Dynamic);
    expect(body.mass).toBe(10);
  });

  test("should add force", () => {
    const body = new RigidbodyBuilder().build();
    RigidbodyUtils.addForce(body, [1, 0, 0]);
    expect(body.force[0]).toBe(1);
  });

  test("should add torque", () => {
    const body = new RigidbodyBuilder().build();
    RigidbodyUtils.addTorque(body, [0, 1, 0]);
    expect(body.torque[1]).toBe(1);
  });

  test("should apply impulse", () => {
    const body = new RigidbodyBuilder().build();
    RigidbodyUtils.applyImpulse(body, [1, 0, 0]);
    expect(body.velocity[0]).not.toBe(0);
  });

  test("should move", () => {
    const body = new RigidbodyBuilder().build();
    const originalPos = [...body.position];
    RigidbodyUtils.move(body, [1, 0, 0]);
    expect(body.position).not.toEqual(originalPos);
  });

  test("should teleport", () => {
    const body = new RigidbodyBuilder().build();
    RigidbodyUtils.teleport(body, [5, 5, 5]);
    expect(body.position).toEqual([5, 5, 5]);
  });

  test("should wake up", () => {
    const body = new RigidbodyBuilder().build();
    body.awake = false;
    RigidbodyUtils.wakeUp(body);
    expect(body.awake).toBe(true);
  });

  test("should sleep", () => {
    const body = new RigidbodyBuilder().build();
    body.awake = true;
    RigidbodyUtils.sleep(body);
    expect(body.awake).toBe(false);
  });

  test("should integrate velocity", () => {
    const body = new RigidbodyBuilder()
      .setType(RigidbodyType.Dynamic)
      .setMass(1)
      .build();
    body.force = [10, 0, 0];
    RigidbodyUtils.integrateVelocity(body, 0.1);
    expect(body.velocity[0]).toBeGreaterThan(0);
  });

  test("should integrate position", () => {
    const body = new RigidbodyBuilder()
      .setType(RigidbodyType.Dynamic)
      .build();
    body.velocity = [1, 0, 0];
    const originalPos = [...body.position];
    RigidbodyUtils.integratePosition(body, 0.1);
    expect(body.position[0]).toBeGreaterThan(originalPos[0]);
  });
});
