import { Collider, ColliderBuilder, BoxColliderBuilder, SphereColliderBuilder, CapsuleColliderBuilder, ColliderType } from "../index.js";

describe("Collider", () => {
  test("should create collider with builder", () => {
    const collider = new ColliderBuilder()
      .setType(ColliderType.Box)
      .build();
    expect(collider.type).toBe(ColliderType.Box);
  });

  test("should create box collider", () => {
    const collider = new BoxColliderBuilder()
      .setSize([1, 1, 1])
      .build();
    expect(collider.type).toBe(ColliderType.Box);
    expect(collider.size).toEqual([1, 1, 1]);
  });

  test("should create sphere collider", () => {
    const collider = new SphereColliderBuilder()
      .setRadius(0.5)
      .build();
    expect(collider.type).toBe(ColliderType.Sphere);
    expect(collider.radius).toBe(0.5);
  });

  test("should create capsule collider", () => {
    const collider = new CapsuleColliderBuilder()
      .setRadius(0.5)
      .setHeight(2)
      .build();
    expect(collider.type).toBe(ColliderType.Capsule);
    expect(collider.radius).toBe(0.5);
    expect(collider.height).toBe(2);
  });

  test("should set layer", () => {
    const collider = new ColliderBuilder()
      .setLayer(5)
      .build();
    expect(collider.layer).toBe(5);
  });

  test("should set trigger", () => {
    const collider = new ColliderBuilder()
      .setTrigger(true)
      .build();
    expect(collider.isTrigger).toBe(true);
  });

  test("should set center", () => {
    const collider = new ColliderBuilder()
      .setCenter([1, 2, 3])
      .build();
    expect(collider.center).toEqual([1, 2, 3]);
  });
});
