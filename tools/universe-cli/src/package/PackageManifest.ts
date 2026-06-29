import { Package, PackageType } from "./Package.js";

export interface PackageManifest {
  name: string;
  version: string;
  description?: string;
  type: PackageType;
  author?: string;
  license?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
  main?: string;
  types?: string;
  files?: string[];
  keywords?: string[];
  repository?: string;
  homepage?: string;
  bugs?: string;
}

export class PackageManifestParser {
  static parse(content: string): PackageManifest {
    return JSON.parse(content) as PackageManifest;
  }

  static stringify(manifest: PackageManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toPackage(manifest: PackageManifest, path?: string): Package {
    return {
      name: manifest.name,
      version: manifest.version,
      type: manifest.type,
      description: manifest.description,
      author: manifest.author,
      license: manifest.license,
      dependencies: manifest.dependencies,
      path,
      installed: false
    };
  }
}
