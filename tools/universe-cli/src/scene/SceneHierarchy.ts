import { SceneNode as ISceneNode } from "./Scene.js";
import { SceneNodeImpl } from "./SceneNode.js";

export class SceneHierarchy {
  constructor(private readonly rootNode: SceneNodeImpl) {}

  addChild(parentId: string, node: SceneNodeImpl): boolean {
    const parent = this.rootNode.findChild(parentId);
    if (parent) {
      parent.addChild(node);
      return true;
    }
    return false;
  }

  removeChild(parentId: string, nodeId: string): boolean {
    const parent = this.rootNode.findChild(parentId);
    if (parent) {
      parent.removeChild(nodeId);
      return true;
    }
    return false;
  }

  moveChild(fromParentId: string, toParentId: string, nodeId: string): boolean {
    const fromParent = this.rootNode.findChild(fromParentId);
    const toParent = this.rootNode.findChild(toParentId);
    const node = this.rootNode.findChild(nodeId);

    if (fromParent && toParent && node) {
      fromParent.removeChild(nodeId);
      toParent.addChild(node);
      return true;
    }
    return false;
  }

  findNode(id: string): SceneNodeImpl | undefined {
    return this.rootNode.findChild(id);
  }

  findByName(name: string): SceneNodeImpl | undefined {
    return this.rootNode.findByName(name);
  }

  cloneNode(nodeId: string): SceneNodeImpl | undefined {
    const node = this.rootNode.findChild(nodeId);
    return node?.clone();
  }

  destroyNode(nodeId: string): boolean {
    const node = this.rootNode.findChild(nodeId);
    if (node) {
      node.destroy();
      return true;
    }
    return false;
  }
}
