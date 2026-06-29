import { Template } from "./Template.js";

export class TemplateRegistry {
  private templates = new Map<string, Template>();

  register(template: Template): void {
    this.templates.set(template.id, template);
  }

  get(id: string): Template | undefined {
    return this.templates.get(id);
  }

  list(): Template[] {
    return Array.from(this.templates.values());
  }

  searchClosest(id: string): string | null {
    const lowerId = id.toLowerCase();
    let bestMatch: { id: string; score: number } | null = null;

    for (const template of this.templates.values()) {
      const score = this.distance(lowerId, template.id.toLowerCase());
      if (!bestMatch || score < bestMatch.score) {
        bestMatch = { id: template.id, score };
      }
    }

    return bestMatch ? bestMatch.id : null;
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
