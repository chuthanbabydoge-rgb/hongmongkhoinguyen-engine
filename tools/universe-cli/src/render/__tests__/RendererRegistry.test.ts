import { RendererRegistry } from "../RendererRegistry.js";
import { BaseRenderer, createRendererId, BackendType } from "../Renderer.js";
import { NullRenderer } from "../RenderBackend.js";

describe("RendererRegistry", () => {
  test("should create registry", () => {
    const registry = new RendererRegistry();
    expect(registry).toBeDefined();
  });

  test("should register renderer", () => {
    const registry = new RendererRegistry();
    const backend = new NullRenderer();
    const renderer = new BaseRenderer(createRendererId(), backend);
    registry.register(renderer);
    expect(registry.exists(renderer.id)).toBe(true);
  });

  test("should find renderer", () => {
    const registry = new RendererRegistry();
    const backend = new NullRenderer();
    const renderer = new BaseRenderer(createRendererId(), backend);
    registry.register(renderer);
    const found = registry.find(renderer.id);
    expect(found).toBe(renderer);
  });

  test("should list renderers", () => {
    const registry = new RendererRegistry();
    const backend = new NullRenderer();
    const renderer = new BaseRenderer(createRendererId(), backend);
    registry.register(renderer);
    const list = registry.list();
    expect(list.length).toBe(1);
  });

  test("should unregister renderer", () => {
    const registry = new RendererRegistry();
    const backend = new NullRenderer();
    const renderer = new BaseRenderer(createRendererId(), backend);
    registry.register(renderer);
    registry.unregister(renderer.id);
    expect(registry.exists(renderer.id)).toBe(false);
  });

  test("should set current renderer", () => {
    const registry = new RendererRegistry();
    const backend = new NullRenderer();
    const renderer = new BaseRenderer(createRendererId(), backend);
    registry.register(renderer);
    const set = registry.setCurrent(renderer.id);
    expect(set).toBe(true);
    const current = registry.getCurrent();
    expect(current).toBe(renderer);
  });

  test("should register pipeline", () => {
    const registry = new RendererRegistry();
    const { RenderPipeline } = require("../RenderPipeline.js");
    const pipeline = new RenderPipeline();
    registry.registerPipeline("test", pipeline);
    const found = registry.findPipeline("test");
    expect(found).toBe(pipeline);
  });

  test("should register graph", () => {
    const registry = new RendererRegistry();
    const { RenderGraph } = require("../RenderGraph.js");
    const graph = new RenderGraph();
    registry.registerGraph("test", graph);
    const found = registry.findGraph("test");
    expect(found).toBe(graph);
  });

  test("should clear registry", () => {
    const registry = new RendererRegistry();
    const backend = new NullRenderer();
    const renderer = new BaseRenderer(createRendererId(), backend);
    registry.register(renderer);
    registry.clear();
    expect(registry.list().length).toBe(0);
  });
});
