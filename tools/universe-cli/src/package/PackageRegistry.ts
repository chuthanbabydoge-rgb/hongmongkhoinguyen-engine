import { Package, PackageType } from "./Package.js";

export interface PackageRepositoryConfig {
  name: string;
  url: string;
  type: "local" | "remote";
}

export class PackageRegistry {
  private packages = new Map<string, Package>();
  private repositories: PackageRepositoryConfig[] = [];

  register(pkg: Package): void {
    this.packages.set(pkg.name, pkg);
  }

  unregister(name: string): boolean {
    return this.packages.delete(name);
  }

  get(name: string): Package | undefined {
    return this.packages.get(name);
  }

  has(name: string): boolean {
    return this.packages.has(name);
  }

  getAll(): Package[] {
    return Array.from(this.packages.values());
  }

  getByType(type: PackageType): Package[] {
    return Array.from(this.packages.values()).filter((pkg) => pkg.type === type);
  }

  search(keyword: string): Package[] {
    const lowerKeyword = keyword.toLowerCase();
    return Array.from(this.packages.values()).filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(lowerKeyword) ||
        pkg.description?.toLowerCase().includes(lowerKeyword)
    );
  }

  addRepository(repository: PackageRepositoryConfig): void {
    this.repositories.push(repository);
  }

  getRepositories(): PackageRepositoryConfig[] {
    return [...this.repositories];
  }

  clear(): void {
    this.packages.clear();
    this.repositories = [];
  }
}
