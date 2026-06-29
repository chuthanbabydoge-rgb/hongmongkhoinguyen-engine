import { Renderer, RendererType, createRendererId } from "./Renderer.js";
import { RendererRegistry } from "./RendererRegistry.js";
import { RendererFactory } from "./RendererFactory.js";
import { RendererCapabilitiesManager } from "./RendererCapabilities.js";
import { RendererStatistics } from "./RendererStatistics.js";
import { RendererValidator } from "./RendererValidator.js";
import { RendererLifecycle } from "./RendererLifecycle.js";
import { RendererLogger } from "./RendererLogger.js";
import { BaseRendererSDK } from "./RendererAPI.js";
import { EventManager } from "../events/EventManager.js";

export const RendererEvents = {
  RendererCreated: "renderer.created",
  RendererInitialized: "renderer.initialized",
  RendererStarted: "renderer.started",
  RendererPaused: "renderer.paused",
  RendererStopped: "renderer.stopped",
  RendererDestroyed: "renderer.destroyed"
} as const;

export class RendererManager extends BaseRendererSDK {
  private static instance: RendererManager;
  readonly registry = new RendererRegistry();
  readonly factory = new RendererFactory();
  readonly capabilities = new RendererCapabilitiesManager();
  readonly statistics = new RendererStatistics();
  readonly validator = new RendererValidator();
  readonly lifecycle = new RendererLifecycle();

  constructor() {
    super();
  }

  static getInstance(): RendererManager {
    if (!RendererManager.instance) {
      RendererManager.instance = new RendererManager();
    }
    return RendererManager.instance;
  }

  static reset(): void {
    RendererManager.instance = new RendererManager();
  }

  initialize(): void {
    this.lifecycle.setState("Initialized");
    EventManager.getInstance().emit(RendererEvents.RendererInitialized, {}, "RendererManager");
  }

  shutdown(): void {
    this.registry.clear();
    this.statistics.reset();
    this.lifecycle.setState("Disposed");
    EventManager.getInstance().emit(RendererEvents.RendererDestroyed, {}, "RendererManager");
  }

  start(): void {
    this.lifecycle.setState("Running");
    EventManager.getInstance().emit(RendererEvents.RendererStarted, {}, "RendererManager");
  }

  stop(): void {
    this.lifecycle.setState("Stopped");
    EventManager.getInstance().emit(RendererEvents.RendererStopped, {}, "RendererManager");
  }

  pause(): void {
    this.lifecycle.setState("Paused");
    EventManager.getInstance().emit(RendererEvents.RendererPaused, {}, "RendererManager");
  }

  resume(): void {
    this.lifecycle.setState("Running");
  }

  status(): string {
    return this.lifecycle.getState();
  }

  validate(): boolean {
    const valid = this.validator.validateCurrent();
    if (valid) {
      this.lifecycle.setState("Validated");
    }
    return valid;
  }

  getStatistics(): RendererStatistics {
    return this.statistics;
  }

  createRenderer(type: RendererType): Renderer | null {
    const renderer = this.factory.create(type);
    if (renderer) {
      this.registry.register(renderer);
      EventManager.getInstance().emit(RendererEvents.RendererCreated, { rendererId: renderer.id }, "RendererManager");
    }
    return renderer;
  }

  destroyRenderer(rendererId: string): boolean {
    return this.registry.unregister(rendererId);
  }

  getCurrentRenderer(): Renderer | undefined {
    return this.registry.getCurrent();
  }

  setCurrentRenderer(rendererId: string): boolean {
    return this.registry.setCurrent(rendererId);
  }
}
