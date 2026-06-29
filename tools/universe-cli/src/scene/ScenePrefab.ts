import { SceneNode as ISceneNode } from "./Scene.js";
import { SceneNodeImpl } from "./SceneNode.js";

export interface ScenePrefab {
  id: string;
  name: string;
  rootNode: SceneNodeImpl;
  isNested: boolean;
  parentPrefab?: string;
}

export class ScenePrefabManager {
  private prefabs = new Map<string, ScenePrefab>();

  createPrefab(id: string, name: string, rootNode: SceneNodeImpl): ScenePrefab {
    const prefab: ScenePrefab = {
      id,
      name,
      rootNode: rootNode.clone(),
      isNested: false
    };
    this.prefabs.set(id, prefab);
    return prefab;
  }

  instantiate(prefabId: string): SceneNodeImpl | undefined {
    const prefab = this.prefabs.get(prefabId);
    return prefab?.rootNode.clone();
  }

  updatePrefab(prefabId: string, rootNode: SceneNodeImpl): boolean {
    const prefab = this.prefabs.get(prefabId);
    if (prefab) {
      prefab.rootNode = rootNode.clone();
      return true;
    }
    return false;
  }

  apply(prefabId: string, node: SceneNodeImpl): boolean {
    const prefab = this.prefabs.get(prefabId);
    if (prefab) {
      const cloned = prefab.rootNode.clone();
      node.transform = cloned.transform;
      node.components = cloned.components;
      return true;
    }
    return false;
  }

  revert(prefabId: string, node: SceneNodeImpl): boolean {
    return this.apply(prefabId, node);
  }

  createNestedPrefab(id: string, name: string, rootNode: SceneNodeImpl, parentPrefabId: string): ScenePrefab {
    const prefab: ScenePrefab = {
      id,
      name,
      rootNode: rootNode.clone(),
      isNested: true,
      parentPrefab: parentPrefabId
    };
    this.prefabs.set(id, prefab);
    return prefab;
  }

  get(prefabId: string): ScenePrefab | undefined {
    return this.prefabs.get(prefabId);
  }

  list(): ScenePrefab[] {
    return Array.from(this.prefabs.values());
  }

  remove(prefabId: string): void {
    this.prefabs.delete(prefabId);
  }
}
