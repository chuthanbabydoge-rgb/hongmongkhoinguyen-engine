import { EntityTag } from "./Entity.js";

export class EntityTagManager {
  private tags = new Map<string, Set<string>>();

  addTag(entityId: string, tag: EntityTag): void {
    if (!this.tags.has(entityId)) {
      this.tags.set(entityId, new Set());
    }
    this.tags.get(entityId)!.add(tag);
  }

  removeTag(entityId: string, tag: EntityTag): void {
    this.tags.get(entityId)?.delete(tag);
  }

  hasTag(entityId: string, tag: EntityTag): boolean {
    return this.tags.get(entityId)?.has(tag) ?? false;
  }

  getTags(entityId: string): EntityTag[] {
    return Array.from(this.tags.get(entityId) ?? []) as EntityTag[];
  }

  findEntitiesByTag(tag: EntityTag): string[] {
    const result: string[] = [];
    for (const [entityId, tags] of this.tags.entries()) {
      if (tags.has(tag)) {
        result.push(entityId);
      }
    }
    return result;
  }

  clearEntityTags(entityId: string): void {
    this.tags.delete(entityId);
  }

  clearAll(): void {
    this.tags.clear();
  }
}
