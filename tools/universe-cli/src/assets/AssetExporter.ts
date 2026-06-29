import { AssetFormat } from "./AssetFormat.js";

export interface ExportResult {
  success: boolean;
  filePath?: string;
  error?: string;
}

export interface AssetExporter {
  format: AssetFormat;
  export(asset: unknown, outputPath: string): Promise<ExportResult>;
}

export class AssetExporterRegistry {
  private exporters = new Map<AssetFormat, AssetExporter>();

  register(exporter: AssetExporter): void {
    this.exporters.set(exporter.format, exporter);
  }

  unregister(format: AssetFormat): boolean {
    return this.exporters.delete(format);
  }

  get(format: AssetFormat): AssetExporter | undefined {
    return this.exporters.get(format);
  }

  has(format: AssetFormat): boolean {
    return this.exporters.has(format);
  }

  getAll(): AssetExporter[] {
    return Array.from(this.exporters.values());
  }

  clear(): void {
    this.exporters.clear();
  }
}
