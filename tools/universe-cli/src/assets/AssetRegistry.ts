import { Asset } from "./Asset.js";
import { AssetType } from "./AssetTypes.js";

export class AssetRegistry {
  private assets = new Map<string, Asset>();
  private byType = new Map<AssetType, Set<string>>();
  private byName = new Map<string, string>();

  register(asset: Asset): void {
    this.assets.set(asset.uuid, asset);
    
    if (!this.byType.has(asset.type)) {
      this.byType.set(asset.type, new Set());
    }
    this.byType.get(asset.type)!.add(asset.uuid);
    
    this.byName.set(asset.name, asset.uuid);
  }

  unregister(uuid: string): boolean {
    const asset = this.assets.get(uuid);
    if (!asset) {
      return false;
    }

    this.assets.delete(uuid);
    this.byType.get(asset.type)?.delete(uuid);
    this.byName.delete(asset.name);
    return true;
  }

  get(uuid: string): Asset | undefined {
    return this.assets.get(uuid);
  }

  getByName(name: string): Asset | undefined {
    const uuid = this.byName.get(name);
    return uuid ? this.assets.get(uuid) : undefined;
  }

  getByType(type: AssetType): Asset[] {
    const uuids = this.byType.get(type) ?? [];
    return Array.from(uuids).map((uuid) => this.assets.get(uuid)!).filter(Boolean);
  }

  getAll(): Asset[] {
    return Array.from(this.assets.values());
  }

  has(uuid: string): boolean {
    return this.assets.has(uuid);
  }

  hasName(name: string): boolean {
    return this.byName.has(name);
  }

  clear(): void {
    this.assets.clear();
    this.byType.clear();
    this.byName.clear();
  }
}
