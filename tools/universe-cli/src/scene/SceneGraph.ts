import { SceneNode as ISceneNode } from "./Scene.js";
import { SceneNodeImpl } from "./SceneNode.js";

export class SceneGraph {
  constructor(private readonly rootNode: SceneNodeImpl) {}

  traverseDFS(callback: (node: SceneNodeImpl) => void): void {
    const traverse = (node: SceneNodeImpl): void => {
      callback(node);
      for (const child of node.children) {
        traverse(child);
      }
    };
    traverse(this.rootNode);
  }

  traverseBFS(callback: (node: SceneNodeImpl) => void): void {
    const queue: SceneNodeImpl[] = [this.rootNode];
    while (queue.length > 0) {
      const node = queue.shift()!;
      callback(node);
      queue.push(...node.children);
    }
  }

  visit(visitor: (node: SceneNodeImpl) => void): void {
    this.traverseDFS(visitor);
  }

  query(predicate: (node: SceneNodeImpl) => boolean): SceneNodeImpl[] {
    const results: SceneNodeImpl[] = [];
    this.traverseDFS((node) => {
      if (predicate(node)) {
        results.push(node);
      }
    });
    return results;
  }

  search(name: string): SceneNodeImpl | undefined {
    return this.rootNode.findByName(name);
  }

  *[Symbol.iterator](): Iterator<SceneNodeImpl> {
    const nodes: SceneNodeImpl[] = [];
    this.traverseDFS((node) => nodes.push(node));
    for (const node of nodes) {
      yield node;
    }
  }
}
