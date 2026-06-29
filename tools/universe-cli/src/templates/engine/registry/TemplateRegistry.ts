import { BaseTemplate } from "../BaseTemplate.js";

export class TemplateRegistry {
  private templates = new Map<string, BaseTemplate>();

  register(template: BaseTemplate): void {
    this.templates.set(template.name, template);
  }

  get(name: string): BaseTemplate | undefined {
    return this.templates.get(name);
  }

  list(): string[] {
    return Array.from(this.templates.keys());
  }
}
