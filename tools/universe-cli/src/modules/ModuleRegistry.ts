import { Module } from "./Module.js";

export class ModuleRegistry {
  private modules = new Map<string, Module>();

  register(module: Module): void {
    if (this.modules.has(module.id)) {
      throw new Error(`Duplicate module id detected: ${module.id}`);
    }
    this.modules.set(module.id, module);
  }

  unregister(moduleId: string): void {
    this.modules.delete(moduleId);
  }

  find(moduleId: string): Module | undefined {
    return this.modules.get(moduleId);
  }

  list(): Module[] {
    return Array.from(this.modules.values());
  }

  has(moduleId: string): boolean {
    return this.modules.has(moduleId);
  }

  suggest(moduleId: string): string | null {
    const lowerId = moduleId.toLowerCase();
    let best: { id: string; score: number } | null = null;

    for (const module of this.modules.values()) {
      const score = this.distance(lowerId, module.id.toLowerCase());
      if (!best || score < best.score) {
        best = { id: module.id, score };
      }
    }

    return best?.id ?? null;
  }

  private distance(a: string, b: string): number {
    const matrix: number[][] = [];
    for (let i = 0; i <= a.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= b.length; j++) {
      matrix[0][j] = j;
    }
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return matrix[a.length][b.length];
  }
}
