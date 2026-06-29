import { PhysicsMaterial, PhysicsMaterialBuilder, MaterialCombineMode } from "../index.js";

describe("PhysicsMaterial", () => {
  test("should create material with builder", () => {
    const material = new PhysicsMaterialBuilder()
      .setStaticFriction(0.5)
      .setDynamicFriction(0.4)
      .setRestitution(0.3)
      .build();
    expect(material.staticFriction).toBe(0.5);
    expect(material.dynamicFriction).toBe(0.4);
    expect(material.restitution).toBe(0.3);
  });

  test("should set friction combine mode", () => {
    const material = new PhysicsMaterialBuilder()
      .setFrictionCombineMode(MaterialCombineMode.Multiply)
      .build();
    expect(material.frictionCombineMode).toBe(MaterialCombineMode.Multiply);
  });

  test("should set restitution combine mode", () => {
    const material = new PhysicsMaterialBuilder()
      .setRestitutionCombineMode(MaterialCombineMode.Maximum)
      .build();
    expect(material.restitutionCombineMode).toBe(MaterialCombineMode.Maximum);
  });

  test("should have default values", () => {
    const material = new PhysicsMaterialBuilder().build();
    expect(material.staticFriction).toBe(0.5);
    expect(material.dynamicFriction).toBe(0.5);
    expect(material.restitution).toBe(0);
  });
});
