import { Entity } from "./Entity.js";

export class EntityHierarchy {
  constructor(private readonly root: Entity) {}

  findParent(entity: Entity): Entity | null {
    return entity.parent;
  }

  findChildren(entity: Entity): Entity[] {
    return entity.children;
  }

  findSiblings(entity: Entity): Entity[] {
    if (!entity.parent) {
      return [];
    }
    return entity.parent.children.filter((child) => child.id !== entity.id);
  }

  findRoot(): Entity {
    let current: Entity | null = this.root;
    while (current?.parent) {
      current = current.parent;
    }
    return current ?? this.root;
  }

  getDepth(entity: Entity): number {
    let depth = 0;
    let current: Entity | null = entity;
    while (current?.parent) {
      depth++;
      current = current.parent;
    }
    return depth;
  }

  traverse(callback: (entity: Entity) => void): void {
    const traverseRecursive = (entity: Entity): void => {
      callback(entity);
      for (const child of entity.children) {
        traverseRecursive(child);
      }
    };
    traverseRecursive(this.root);
  }

  addChild(parent: Entity, child: Entity): void {
    child.parent = parent;
    parent.children.push(child);
  }

  removeChild(parent: Entity, childId: string): void {
    const index = parent.children.findIndex((c) => c.id === childId);
    if (index !== -1) {
      parent.children[index].parent = null;
      parent.children.splice(index, 1);
    }
  }

  reparent(child: Entity, newParent: Entity): void {
    if (child.parent) {
      this.removeChild(child.parent, child.id);
    }
    this.addChild(newParent, child);
  }
}
