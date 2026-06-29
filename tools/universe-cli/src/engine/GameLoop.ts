import { EngineLoop, LoopState } from "./EngineLoop.js";
import { TimeManager } from "./TimeManager.js";
import { TickManager } from "./TickManager.js";

export class GameLoop extends EngineLoop {
  readonly timeManager = new TimeManager();
  readonly tickManager = new TickManager();

  constructor() {
    super();
  }

  protected onInitialize(): void {
    super.onInitialize();
    this.timeManager.start();
  }

  protected onFixedUpdate(): void {
    super.onFixedUpdate();
    const fixedDeltaTime = this.timeManager.getFixedDeltaTime();
    this.tickManager.tick("Physics", fixedDeltaTime);
  }

  protected onUpdate(): void {
    super.onUpdate();
    const deltaTime = this.timeManager.getDeltaTime();
    this.tickManager.tick("Update", deltaTime);
  }

  protected onLateUpdate(): void {
    super.onLateUpdate();
    const deltaTime = this.timeManager.getDeltaTime();
    this.tickManager.tick("LateUpdate", deltaTime);
  }

  protected onRender(): void {
    super.onRender();
    this.tickManager.tick("Render", this.timeManager.getDeltaTime());
  }

  protected onShutdown(): void {
    super.onShutdown();
    this.timeManager.stop();
  }

  getTimeManager(): TimeManager {
    return this.timeManager;
  }

  getTickManager(): TickManager {
    return this.tickManager;
  }
}
