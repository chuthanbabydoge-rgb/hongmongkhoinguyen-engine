export type LoopState = "Initialize" | "Load" | "Start" | "Input" | "FixedUpdate" | "Update" | "LateUpdate" | "PreRender" | "Render" | "PostRender" | "Present" | "Shutdown";

export class EngineLoop {
  private state: LoopState = "Initialize";
  private running = false;
  private stages = new Map<LoopState, () => void>();

  constructor() {
    this.setupDefaultStages();
  }

  private setupDefaultStages(): void {
    this.stages.set("Initialize", () => this.onInitialize());
    this.stages.set("Load", () => this.onLoad());
    this.stages.set("Start", () => this.onStart());
    this.stages.set("Input", () => this.onInput());
    this.stages.set("FixedUpdate", () => this.onFixedUpdate());
    this.stages.set("Update", () => this.onUpdate());
    this.stages.set("LateUpdate", () => this.onLateUpdate());
    this.stages.set("PreRender", () => this.onPreRender());
    this.stages.set("Render", () => this.onRender());
    this.stages.set("PostRender", () => this.onPostRender());
    this.stages.set("Present", () => this.onPresent());
    this.stages.set("Shutdown", () => this.onShutdown());
  }

  getState(): LoopState {
    return this.state;
  }

  setState(state: LoopState): void {
    this.state = state;
  }

  isRunning(): boolean {
    return this.running;
  }

  start(): void {
    this.running = true;
    this.run();
  }

  stop(): void {
    this.running = false;
    this.setState("Shutdown");
  }

  private run(): void {
    while (this.running) {
      this.executeStage("Initialize");
      this.executeStage("Load");
      this.executeStage("Start");
      this.executeStage("Input");
      this.executeStage("FixedUpdate");
      this.executeStage("Update");
      this.executeStage("LateUpdate");
      this.executeStage("PreRender");
      this.executeStage("Render");
      this.executeStage("PostRender");
      this.executeStage("Present");
    }
    this.executeStage("Shutdown");
  }

  executeStage(stage: LoopState): void {
    this.setState(stage);
    const handler = this.stages.get(stage);
    if (handler) {
      handler();
    }
  }

  setStageHandler(stage: LoopState, handler: () => void): void {
    this.stages.set(stage, handler);
  }

  protected onInitialize(): void {
    console.log("Engine Initialize");
  }

  protected onLoad(): void {
    console.log("Engine Load");
  }

  protected onStart(): void {
    console.log("Engine Start");
  }

  protected onInput(): void {
    console.log("Engine Input");
  }

  protected onFixedUpdate(): void {
    console.log("Engine FixedUpdate");
  }

  protected onUpdate(): void {
    console.log("Engine Update");
  }

  protected onLateUpdate(): void {
    console.log("Engine LateUpdate");
  }

  protected onPreRender(): void {
    console.log("Engine PreRender");
  }

  protected onRender(): void {
    console.log("Engine Render");
  }

  protected onPostRender(): void {
    console.log("Engine PostRender");
  }

  protected onPresent(): void {
    console.log("Engine Present");
  }

  protected onShutdown(): void {
    console.log("Engine Shutdown");
  }
}
