import { BaseGenerator } from "./base/BaseGenerator.js";
import { ProjectBuilder } from "./ProjectGenerator.js";

export class SDKGenerator extends BaseGenerator {
  readonly type = "sdk";
  private builder = new ProjectBuilder();

  generate(name: string): void {
    this.builder.generate(name, {
      output: "packages",
      suffix: "SDK",
      readmeTitle: "SDK"
    });
  }
}
