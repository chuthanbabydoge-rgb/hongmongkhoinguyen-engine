export interface PipelineStage {
  id: string;
  name: string;
  steps: string[];
}

export class RuntimePipeline {
  private readonly stages: PipelineStage[] = [];

  addStage(name: string, steps: string[]): void {
    this.stages.push({ id: `${this.stages.length + 1}-${name}`, name, steps });
  }

  getStages(): PipelineStage[] {
    return this.stages;
  }

  static buildPipeline(): RuntimePipeline {
    const pipeline = new RuntimePipeline();
    pipeline.addStage("beforeStart", ["prepare"]);
    pipeline.addStage("start", ["start"]);
    pipeline.addStage("afterStart", ["ready"]);
    pipeline.addStage("beforeBuild", ["prepare"]);
    pipeline.addStage("build", ["build"]);
    pipeline.addStage("afterBuild", ["verify"]);
    pipeline.addStage("beforeRun", ["prepare"]);
    pipeline.addStage("run", ["run"]);
    pipeline.addStage("afterRun", ["report"]);
    pipeline.addStage("beforePublish", ["prepare"]);
    pipeline.addStage("publish", ["publish"]);
    pipeline.addStage("afterPublish", ["report"]);
    pipeline.addStage("beforeStop", ["cleanup"]);
    pipeline.addStage("stop", ["stop"]);
    pipeline.addStage("afterStop", ["report"]);
    return pipeline;
  }
}
