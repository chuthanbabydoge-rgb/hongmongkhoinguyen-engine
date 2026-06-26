import { BaseGenerator } from "./base/BaseGenerator.js";
import { ProjectBuilder } from "./ProjectGenerator.js";

export class PluginGenerator extends BaseGenerator {
  readonly type = "plugin";
  private builder = new ProjectBuilder();

  generate(name: string): void {
    this.builder.generate(name, {
      output: "plugins",
      suffix: "Plugin",
      readmeTitle: "Plugin"
    });
  }
}
