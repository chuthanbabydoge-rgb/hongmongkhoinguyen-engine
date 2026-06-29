import { Renderer } from "./Renderer.js";
import { RenderPipeline } from "./RenderPipeline.js";
import { RenderGraph } from "./RenderGraph.js";
import { RenderPass } from "./RenderPass.js";
import { RenderBackend, BackendType } from "./RenderBackend.js";

export class RendererRegistry {
  private renderers = new Map<string, Renderer>();
  private pipelines = new Map<string, RenderPipeline>();
  private graphs = new Map<string, RenderGraph>();
  private passes = new Map<string, RenderPass>();
  private backends = new Map<BackendType, RenderBackend>();
  private currentRendererId: string | null = null;

  register(renderer: Renderer): void {
    this.renderers.set(renderer.id, renderer);
  }

  registerRenderer(renderer: Renderer): void {
    this.renderers.set(renderer.id, renderer);
  }

  unregister(rendererId: string): boolean {
    if (this.currentRendererId === rendererId) {
      this.currentRendererId = null;
    }
    return this.renderers.delete(rendererId);
  }

  unregisterRenderer(rendererId: string): boolean {
    if (this.currentRendererId === rendererId) {
      this.currentRendererId = null;
    }
    return this.renderers.delete(rendererId);
  }

  registerPipeline(id: string, pipeline: RenderPipeline): void {
    this.pipelines.set(id, pipeline);
  }

  registerGraph(id: string, graph: RenderGraph): void {
    this.graphs.set(id, graph);
  }

  registerPass(pass: RenderPass): void {
    this.passes.set(pass.id, pass);
  }

  registerBackend(backend: RenderBackend): void {
    this.backends.set(backend.type, backend);
  }

  find(rendererId: string): Renderer | undefined {
    return this.renderers.get(rendererId);
  }

  findRenderer(rendererId: string): Renderer | undefined {
    return this.renderers.get(rendererId);
  }

  findPipeline(id: string): RenderPipeline | undefined {
    return this.pipelines.get(id);
  }

  findGraph(id: string): RenderGraph | undefined {
    return this.graphs.get(id);
  }

  findPass(passId: string): RenderPass | undefined {
    return this.passes.get(passId);
  }

  findBackend(type: BackendType): RenderBackend | undefined {
    return this.backends.get(type);
  }

  list(): Renderer[] {
    return Array.from(this.renderers.values());
  }

  listRenderers(): Renderer[] {
    return Array.from(this.renderers.values());
  }

  listPipelines(): RenderPipeline[] {
    return Array.from(this.pipelines.values());
  }

  listGraphs(): RenderGraph[] {
    return Array.from(this.graphs.values());
  }

  listPasses(): RenderPass[] {
    return Array.from(this.passes.values());
  }

  getCurrent(): Renderer | undefined {
    if (this.currentRendererId) {
      return this.renderers.get(this.currentRendererId);
    }
    return undefined;
  }

  getCurrentRenderer(): Renderer | undefined {
    if (this.currentRendererId) {
      return this.renderers.get(this.currentRendererId);
    }
    return undefined;
  }

  setCurrent(rendererId: string): boolean {
    if (this.renderers.has(rendererId)) {
      this.currentRendererId = rendererId;
      return true;
    }
    return false;
  }

  setCurrentRenderer(rendererId: string): boolean {
    if (this.renderers.has(rendererId)) {
      this.currentRendererId = rendererId;
      return true;
    }
    return false;
  }

  exists(rendererId: string): boolean {
    return this.renderers.has(rendererId);
  }

  clear(): void {
    this.renderers.clear();
    this.pipelines.clear();
    this.graphs.clear();
    this.passes.clear();
    this.backends.clear();
    this.currentRendererId = null;
  }
}
