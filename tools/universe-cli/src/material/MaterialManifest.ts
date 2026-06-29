export interface MaterialManifest {
  id: string;
  name: string;
  version: string;
  type: string;
  dependencies: string[];
  parameters: Record<string, unknown>;
  textures: Record<string, string>;
  metadata: Record<string, unknown>;
}

export class MaterialManifestManager {
  private manifests = new Map<string, MaterialManifest>();

  setManifest(id: string, manifest: MaterialManifest): void {
    this.manifests.set(id, manifest);
  }

  getManifest(id: string): MaterialManifest | undefined {
    return this.manifests.get(id);
  }

  listManifests(): MaterialManifest[] {
    return Array.from(this.manifests.values());
  }

  clear(): void {
    this.manifests.clear();
  }
}
