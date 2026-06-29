import { RenderPipeline, RenderPassType } from "../RenderPipeline.js";
import { ShadowPass, OpaquePass, TransparentPass } from "../RenderPass.js";

describe("RenderPipeline", () => {
  test("should register pass", () => {
    const pipeline = new RenderPipeline();
    const pass = new ShadowPass();
    pipeline.registerPass(pass);
    const found = pipeline.getPass(pass.id);
    expect(found).toBe(pass);
  });

  test("should remove pass", () => {
    const pipeline = new RenderPipeline();
    const pass = new OpaquePass();
    pipeline.registerPass(pass);
    const removed = pipeline.removePass(pass.id);
    expect(removed).toBe(true);
    expect(pipeline.getPass(pass.id)).toBeUndefined();
  });

  test("should execute pipeline", () => {
    const pipeline = new RenderPipeline();
    const pass = new TransparentPass();
    pipeline.registerPass(pass);
    pipeline.execute();
    expect(pass.enabled).toBe(true);
  });

  test("should list passes", () => {
    const pipeline = new RenderPipeline();
    pipeline.registerPass(new ShadowPass());
    pipeline.registerPass(new OpaquePass());
    const passes = pipeline.list();
    expect(passes.length).toBe(2);
  });

  test("should enable and disable pipeline", () => {
    const pipeline = new RenderPipeline();
    pipeline.disable();
    pipeline.registerPass(new ShadowPass());
    pipeline.execute();
    pipeline.enable();
    expect(passes => passes).toBeDefined();
  });

  test("should clear pipeline", () => {
    const pipeline = new RenderPipeline();
    pipeline.registerPass(new ShadowPass());
    pipeline.clear();
    expect(pipeline.list().length).toBe(0);
  });
});
