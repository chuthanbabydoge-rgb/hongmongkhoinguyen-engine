export interface AssetImporter {
  name: string;
  supportedExtensions: string[];
  import(filePath: string): Promise<unknown>;
}

export interface AssetExporter {
  name: string;
  supportedTypes: string[];
  export(asset: unknown, outputPath: string): Promise<void>;
}

export interface AssetCompiler {
  name: string;
  supportedTypes: string[];
  compile(asset: unknown): Promise<unknown>;
}

export interface AssetProcessor {
  name: string;
  process(asset: unknown): Promise<unknown>;
}

export interface AssetPipeline {
  name: string;
  stages: AssetProcessor[];
}

export interface AssetBundle {
  name: string;
  assets: string[];
  compression: string;
}

export interface AssetCache {
  key: string;
  data: unknown;
  timestamp: number;
}

export interface AssetDatabaseEntry {
  id: string;
  metadata: unknown;
  path: string;
  hash: string;
  size: number;
}

export interface AssetSDK {
  registerImporter(importer: AssetImporter): void;
  registerExporter(exporter: AssetExporter): void;
  registerCompiler(compiler: AssetCompiler): void;
  registerPipeline(pipeline: AssetPipeline): void;
  unregisterImporter(name: string): void;
  unregisterExporter(name: string): void;
  unregisterCompiler(name: string): void;
  unregisterPipeline(name: string): void;
}

export class BaseAssetSDK implements AssetSDK {
  private importers = new Map<string, AssetImporter>();
  private exporters = new Map<string, AssetExporter>();
  private compilers = new Map<string, AssetCompiler>();
  private pipelines = new Map<string, AssetPipeline>();

  registerImporter(importer: AssetImporter): void {
    this.importers.set(importer.name, importer);
  }

  registerExporter(exporter: AssetExporter): void {
    this.exporters.set(exporter.name, exporter);
  }

  registerCompiler(compiler: AssetCompiler): void {
    this.compilers.set(compiler.name, compiler);
  }

  registerPipeline(pipeline: AssetPipeline): void {
    this.pipelines.set(pipeline.name, pipeline);
  }

  unregisterImporter(name: string): void {
    this.importers.delete(name);
  }

  unregisterExporter(name: string): void {
    this.exporters.delete(name);
  }

  unregisterCompiler(name: string): void {
    this.compilers.delete(name);
  }

  unregisterPipeline(name: string): void {
    this.pipelines.delete(name);
  }

  getImporters(): AssetImporter[] {
    return Array.from(this.importers.values());
  }

  getExporters(): AssetExporter[] {
    return Array.from(this.exporters.values());
  }

  getCompilers(): AssetCompiler[] {
    return Array.from(this.compilers.values());
  }

  getPipelines(): AssetPipeline[] {
    return Array.from(this.pipelines.values());
  }
}
