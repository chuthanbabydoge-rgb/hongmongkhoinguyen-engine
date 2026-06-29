import { RendererStatistics } from "../RendererStatistics.js";

describe("RendererStatistics", () => {
  test("should create statistics", () => {
    const stats = new RendererStatistics();
    expect(stats).toBeDefined();
  });

  test("should get stats", () => {
    const stats = new RendererStatistics();
    const data = stats.getStats();
    expect(data.drawCalls).toBe(0);
  });

  test("should update draw calls", () => {
    const stats = new RendererStatistics();
    stats.updateDrawCalls(100);
    const data = stats.getStats();
    expect(data.drawCalls).toBe(100);
  });

  test("should update triangles", () => {
    const stats = new RendererStatistics();
    stats.updateTriangles(1000);
    const data = stats.getStats();
    expect(data.triangles).toBe(1000);
  });

  test("should update FPS", () => {
    const stats = new RendererStatistics();
    stats.updateFPS(60);
    const data = stats.getStats();
    expect(data.fps).toBe(60);
  });

  test("should reset", () => {
    const stats = new RendererStatistics();
    stats.updateDrawCalls(100);
    stats.reset();
    const data = stats.getStats();
    expect(data.drawCalls).toBe(0);
  });
});
