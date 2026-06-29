export interface ShaderManifest {
  id: string;
  name: string;
  version: string;
  stage: string;
  language: string;
  entryPoint: string;
  target: string;
  dependencies: string[];
  keywords: string[];
  macros: Record<string, string>;
  metadata: Record<string, unknown>;
}

export class ShaderManifestManager {
  private manifests = new Map<string, ShaderManifest>();

  setManifest(id: string, manifest: ShaderManifest): void {
    this.manifests.set(id, manifest);
  }

  getManifest(id: string): ShaderManifest | undefined {
    return this.manifests.get(id);
  }

  listManifests(): ShaderManifest[] {
    return Array.from(this.manifests.values());
  }

  clear(): void {
    this.manifests.clear();
  }
}
