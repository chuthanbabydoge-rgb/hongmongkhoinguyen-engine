import { RenderBackend, BackendType } from "./RenderBackend.js";
import { RenderContext } from "./RenderContext.js";

export interface Renderer {
  id: string;
  backend: RenderBackend;
  initialized: boolean;
  initialize(): Promise<boolean>;
  shutdown(): void;
  resize(width: number, height: number): void;
  beginFrame(): void;
  endFrame(): void;
  render(context: RenderContext): void;
  present(): void;
}

export class BaseRenderer implements Renderer {
  id: string;
  backend: RenderBackend;
  initialized = false;

  constructor(id: string, backend: RenderBackend) {
    this.id = id;
    this.backend = backend;
  }

  async initialize(): Promise<boolean> {
    this.initialized = await this.backend.initialize();
    return this.initialized;
  }

  shutdown(): void {
    this.backend.shutdown();
    this.initialized = false;
  }

  resize(width: number, height: number): void {
    this.backend.resize(width, height);
  }

  beginFrame(): void {
    this.backend.beginFrame();
  }

  endFrame(): void {
    this.backend.endFrame();
  }

  render(context: RenderContext): void {
    // Placeholder for render logic
  }

  present(): void {
    this.backend.present();
  }
}

export type RendererType = BackendType;

export function createRendererId(): string {
  return `renderer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
