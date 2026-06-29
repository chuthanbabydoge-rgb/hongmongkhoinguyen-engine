export interface TextureManifest {
  id: string;
  name: string;
  version: string;
  type: string;
  format: string;
  dimensions: { width: number; height: number; depth: number };
  settings: Record<string, unknown>;
  metadata: Record<string, unknown>;
}

export class TextureManifestManager {
  private manifests = new Map<string, TextureManifest>();

  setManifest(id: string, manifest: TextureManifest): void {
    this.manifests.set(id, manifest);
  }

  getManifest(id: string): TextureManifest | undefined {
    return this.manifests.get(id);
  }

  listManifests(): TextureManifest[] {
    return Array.from(this.manifests.values());
  }

  clear(): void {
    this.manifests.clear();
  }
}
