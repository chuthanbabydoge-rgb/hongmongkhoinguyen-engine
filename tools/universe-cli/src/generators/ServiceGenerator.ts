import { BaseGenerator } from "./base/BaseGenerator.js";
import { ProjectBuilder } from "./ProjectGenerator.js";

export class ServiceGenerator extends BaseGenerator {
  readonly type = "service";
  private builder = new ProjectBuilder();

  generate(name: string): void {
    this.builder.generate(name, {
      output: "services",
      suffix: "Service",
      readmeTitle: "Service"
    });
  }
}
