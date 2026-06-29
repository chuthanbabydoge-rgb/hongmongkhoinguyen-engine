import { AssetFormat } from "./AssetFormat.js";

export interface ImportResult {
  success: boolean;
  asset?: unknown;
  error?: string;
}

export interface AssetImporter {
  format: AssetFormat;
  import(filePath: string): Promise<ImportResult>;
}

export class AssetImporterRegistry {
  private importers = new Map<AssetFormat, AssetImporter>();

  register(importer: AssetImporter): void {
    this.importers.set(importer.format, importer);
  }

  unregister(format: AssetFormat): boolean {
    return this.importers.delete(format);
  }

  get(format: AssetFormat): AssetImporter | undefined {
    return this.importers.get(format);
  }

  has(format: AssetFormat): boolean {
    return this.importers.has(format);
  }

  getAll(): AssetImporter[] {
    return Array.from(this.importers.values());
  }

  clear(): void {
    this.importers.clear();
  }
}
