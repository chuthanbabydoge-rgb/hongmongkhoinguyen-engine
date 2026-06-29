import { Texture } from "./Texture.js";

export interface StreamingPriority {
  textureId: string;
  priority: number;
  requested: boolean;
  loaded: boolean;
}

export class TextureStreaming {
  private priorities = new Map<string, StreamingPriority>();
  private memoryBudget = 512; // MB

  load(texture: Texture, priority: number): void {
    this.priorities.set(texture.id, {
      textureId: texture.id,
      priority,
      requested: true,
      loaded: false
    });
  }

  unload(textureId: string): void {
    this.priorities.delete(textureId);
  }

  preload(textureId: string): void {
    const entry = this.priorities.get(textureId);
    if (entry) {
      entry.priority = 1000;
    }
  }

  getPriority(textureId: string): number {
    return this.priorities.get(textureId)?.priority ?? 0;
  }

  setMemoryBudget(budget: number): void {
    this.memoryBudget = budget;
  }

  getMemoryBudget(): number {
    return this.memoryBudget;
  }

  listPriorities(): StreamingPriority[] {
    return Array.from(this.priorities.values());
  }

  clear(): void {
    this.priorities.clear();
  }
}
