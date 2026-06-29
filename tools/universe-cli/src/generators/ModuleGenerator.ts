import { BaseGenerator } from "./base/BaseGenerator.js";
import { ProjectBuilder } from "./ProjectGenerator.js";

export class ModuleGenerator extends BaseGenerator {
  readonly type = "module";
  private builder = new ProjectBuilder();

  generate(name: string): void {
    this.builder.generate(name, {
      output: "packages",
      suffix: "Module",
      readmeTitle: "Module"
    });
  }
}
