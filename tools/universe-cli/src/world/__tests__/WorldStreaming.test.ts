import { WorldStreaming } from "../WorldStreaming.js";

describe("WorldStreaming", () => {
  test("should create streaming", () => {
    const streaming = new WorldStreaming("distance");
    expect(streaming).toBeDefined();
  });

  test("should start streaming", () => {
    const streaming = new WorldStreaming("distance");
    streaming.start({}, { x: 0, y: 0, z: 0 });
    expect(streaming).toBeDefined();
  });

  test("should stop streaming", () => {
    const streaming = new WorldStreaming("distance");
    streaming.start({}, { x: 0, y: 0, z: 0 });
    streaming.stop();
    expect(streaming).toBeDefined();
  });
});
