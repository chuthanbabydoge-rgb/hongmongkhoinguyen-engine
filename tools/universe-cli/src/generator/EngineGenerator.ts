import { BaseGenerator } from "./base/BaseGenerator.js";
import { ProjectBuilder } from "./ProjectGenerator.js";

export class EngineGenerator extends BaseGenerator {
  readonly type = "engine";
  private builder = new ProjectBuilder();

  generate(name: string): void {
    this.builder.generate(name, {
      output: "engines",
      suffix: "Engine",
      readmeTitle: "Engine"
    });
  }
}
