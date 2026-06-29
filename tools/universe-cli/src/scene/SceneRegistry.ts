import { Scene } from "./Scene.js";

export class SceneRegistry {
  private scenes = new Map<string, Scene>();

  register(scene: Scene): void {
    this.scenes.set(scene.id, scene);
  }

  unregister(sceneId: string): void {
    this.scenes.delete(sceneId);
  }

  find(sceneId: string): Scene | undefined {
    return this.scenes.get(sceneId);
  }

  list(): Scene[] {
    return Array.from(this.scenes.values());
  }

  exists(sceneId: string): boolean {
    return this.scenes.has(sceneId);
  }

  clear(): void {
    this.scenes.clear();
  }
}
