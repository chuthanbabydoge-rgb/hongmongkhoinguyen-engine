import { Package } from "./Package.js";

export interface RepositoryConfig {
  name: string;
  url: string;
  type: "local" | "remote";
  auth?: string;
}

export abstract class PackageRepository {
  constructor(protected readonly config: RepositoryConfig) {}

  abstract getPackage(name: string, version?: string): Promise<Package | null>;
  abstract searchPackages(keyword: string): Promise<Package[]>;
  abstract publishPackage(manifest: string, tarball: Buffer): Promise<void>;

  getName(): string {
    return this.config.name;
  }

  getUrl(): string {
    return this.config.url;
  }

  getType(): "local" | "remote" {
    return this.config.type;
  }
}

export class LocalRepository extends PackageRepository {
  async getPackage(name: string, version?: string): Promise<Package | null> {
    return null;
  }

  async searchPackages(keyword: string): Promise<Package[]> {
    return [];
  }

  async publishPackage(manifest: string, tarball: Buffer): Promise<void> {
    throw new Error("Local repository does not support publishing");
  }
}

export class RemoteRepository extends PackageRepository {
  async getPackage(name: string, version?: string): Promise<Package | null> {
    return null;
  }

  async searchPackages(keyword: string): Promise<Package[]> {
    return [];
  }

  async publishPackage(manifest: string, tarball: Buffer): Promise<void> {
    throw new Error("Remote repository publishing not implemented");
  }
}
