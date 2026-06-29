import { Framework } from "./Framework.js";

export class FrameworkRegistry {
  private frameworks = new Map<string, Framework>();

  register(framework: Framework): void {
    this.frameworks.set(framework.id, framework);
  }

  unregister(frameworkId: string): boolean {
    return this.frameworks.delete(frameworkId);
  }

  get(frameworkId: string): Framework | undefined {
    return this.frameworks.get(frameworkId);
  }

  getByName(name: string): Framework | undefined {
    for (const framework of this.frameworks.values()) {
      if (framework.name === name) {
        return framework;
      }
    }
    return undefined;
  }

  getAll(): Framework[] {
    return Array.from(this.frameworks.values());
  }

  has(frameworkId: string): boolean {
    return this.frameworks.has(frameworkId);
  }

  hasName(name: string): boolean {
    return this.getByName(name) !== undefined;
  }

  enable(frameworkId: string): boolean {
    const framework = this.frameworks.get(frameworkId);
    if (framework) {
      framework.enabled = true;
      return true;
    }
    return false;
  }

  disable(frameworkId: string): boolean {
    const framework = this.frameworks.get(frameworkId);
    if (framework) {
      framework.enabled = false;
      return true;
    }
    return false;
  }

  clear(): void {
    this.frameworks.clear();
  }
}
