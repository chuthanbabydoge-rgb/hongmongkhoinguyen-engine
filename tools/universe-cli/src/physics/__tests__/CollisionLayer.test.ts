import { CollisionLayer } from "../index.js";

describe("CollisionLayer", () => {
  let layer: CollisionLayer;

  beforeEach(() => {
    layer = new CollisionLayer();
  });

  test("should have default layers", () => {
    const layers = layer.getLayers();
    expect(layers.size).toBeGreaterThan(0);
  });

  test("should add layer", () => {
    const success = layer.addLayer(10, "Custom");
    expect(success).toBe(true);
    expect(layer.getLayerName(10)).toBe("Custom");
  });

  test("should not add invalid layer", () => {
    const success = layer.addLayer(50, "Invalid");
    expect(success).toBe(false);
  });

  test("should remove layer", () => {
    layer.addLayer(10, "Custom");
    const success = layer.removeLayer(10);
    expect(success).toBe(true);
    expect(layer.getLayerName(10)).toBeUndefined();
  });

  test("should get layer index", () => {
    layer.addLayer(10, "Custom");
    const index = layer.getLayerIndex("Custom");
    expect(index).toBe(10);
  });

  test("should get max layers", () => {
    expect(layer.getMaxLayers()).toBe(32);
  });

  test("should clear layers", () => {
    layer.clear();
    expect(layer.getLayers().size).toBe(0);
  });
});
