import { AssetPipelineManager } from "../AssetPipeline.js";

describe("AssetPipelineManager", () => {
  test("should create pipeline manager", () => {
    const pipeline = new AssetPipelineManager();
    expect(pipeline).toBeDefined();
  });

  test("should list pipelines", () => {
    const pipeline = new AssetPipelineManager();
    const pipelines = pipeline.getPipelines();
    expect(Array.isArray(pipelines)).toBe(true);
  });
});
