import { AssetMetadata } from "./Asset.js";

export class AssetMetadataManager {
  private metadata = new Map<string, AssetMetadata>();

  add(metadata: AssetMetadata): void {
    this.metadata.set(metadata.id, metadata);
  }

  remove(id: string): void {
    this.metadata.delete(id);
  }

  get(id: string): AssetMetadata | undefined {
    return this.metadata.get(id);
  }

  list(): AssetMetadata[] {
    return Array.from(this.metadata.values());
  }

  clear(): void {
    this.metadata.clear();
  }
}
