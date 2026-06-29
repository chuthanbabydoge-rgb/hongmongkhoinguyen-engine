import { Framework } from "./Framework.js";

export class FrameworkRegistry {
  private frameworks = new Map<string, Framework>();

  register(framework: Framework): void {
    if (this.frameworks.has(framework.id)) {
      throw new Error(`Duplicate framework id detected: ${framework.id}`);
    }
    this.frameworks.set(framework.id, framework);
  }

  unregister(frameworkId: string): void {
    this.frameworks.delete(frameworkId);
  }

  find(frameworkId: string): Framework | undefined {
    return this.frameworks.get(frameworkId);
  }

  list(): Framework[] {
    return Array.from(this.frameworks.values());
  }

  has(frameworkId: string): boolean {
    return this.frameworks.has(frameworkId);
  }

  suggest(frameworkId: string): string | null {
    const lowerId = frameworkId.toLowerCase();
    let best: { id: string; score: number } | null = null;

    for (const framework of this.frameworks.values()) {
      const score = this.distance(lowerId, framework.id.toLowerCase());
      if (!best || score < best.score) {
        best = { id: framework.id, score };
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
