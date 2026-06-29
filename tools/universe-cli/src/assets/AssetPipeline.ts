import { Asset } from "./Asset.js";

export type PipelineStep = "import" | "validate" | "convert" | "optimize" | "compress" | "serialize" | "bundle" | "cache";

export interface PipelineContext {
  asset: Asset;
  step: PipelineStep;
  metadata: Record<string, unknown>;
}

export interface PipelineHandler {
  step: PipelineStep;
  handle(context: PipelineContext): Promise<PipelineContext>;
}

export class AssetPipeline {
  private handlers = new Map<PipelineStep, PipelineHandler[]>();

  registerHandler(handler: PipelineHandler): void {
    if (!this.handlers.has(handler.step)) {
      this.handlers.set(handler.step, []);
    }
    this.handlers.get(handler.step)!.push(handler);
  }

  unregisterHandler(step: PipelineStep, handler: PipelineHandler): boolean {
    const handlers = this.handlers.get(step);
    if (!handlers) {
      return false;
    }
    const index = handlers.indexOf(handler);
    if (index > -1) {
      handlers.splice(index, 1);
      return true;
    }
    return false;
  }

  async execute(asset: Asset): Promise<Asset> {
    const steps: PipelineStep[] = ["import", "validate", "convert", "optimize", "compress", "serialize", "bundle", "cache"];
    
    let context: PipelineContext = {
      asset,
      step: "import",
      metadata: {}
    };

    for (const step of steps) {
      context.step = step;
      const handlers = this.handlers.get(step) ?? [];
      
      for (const handler of handlers) {
        context = await handler.handle(context);
      }
    }

    return context.asset;
  }

  getHandlers(step: PipelineStep): PipelineHandler[] {
    return this.handlers.get(step) ?? [];
  }

  clear(): void {
    this.handlers.clear();
  }
}
