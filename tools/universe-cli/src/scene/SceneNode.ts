import { SceneNode as ISceneNode, Transform, SceneComponent } from "./Scene.js";

export class SceneNodeImpl implements ISceneNode {
  id: string;
  name: string;
  parentId: string | null;
  children: SceneNodeImpl[] = [];
  components: SceneComponent[] = [];
  enabled = true;
  active = true;
  transform: Transform;

  constructor(id: string, name: string, parentId: string | null = null) {
    this.id = id;
    this.name = name;
    this.parentId = parentId;
    this.transform = {
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0, w: 1 },
      scale: { x: 1, y: 1, z: 1 }
    };
  }

  addChild(node: SceneNodeImpl): void {
    node.parentId = this.id;
    this.children.push(node);
  }

  removeChild(nodeId: string): void {
    const index = this.children.findIndex((n) => n.id === nodeId);
    if (index !== -1) {
      this.children[index].parentId = null;
      this.children.splice(index, 1);
    }
  }

  findChild(id: string): SceneNodeImpl | undefined {
    if (this.id === id) return this;
    for (const child of this.children) {
      const found = child.findChild(id);
      if (found) return found;
    }
    return undefined;
  }

  findByName(name: string): SceneNodeImpl | undefined {
    if (this.name === name) return this;
    for (const child of this.children) {
      const found = child.findByName(name);
      if (found) return found;
    }
    return undefined;
  }

  clone(): SceneNodeImpl {
    const node = new SceneNodeImpl(`${this.id}_clone`, `${this.name}_clone`, this.parentId);
    node.transform = { ...this.transform };
    node.enabled = this.enabled;
    node.active = this.active;
    node.components = this.components.map((c) => ({ ...c }));
    for (const child of this.children) {
      node.addChild(child.clone());
    }
    return node;
  }

  destroy(): void {
    for (const child of this.children) {
      child.destroy();
    }
    this.children = [];
    this.components = [];
  }
}
