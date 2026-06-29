export interface PackageLockEntry {
  name: string;
  version: string;
  resolved: string;
  integrity?: string;
  dependencies?: Record<string, string>;
}

export interface PackageLock {
  lockfileVersion: number;
  packages: Record<string, PackageLockEntry>;
}

export class PackageLockManager {
  static create(): PackageLock {
    return {
      lockfileVersion: 1,
      packages: {}
    };
  }

  static addPackage(lock: PackageLock, name: string, entry: PackageLockEntry): void {
    lock.packages[name] = entry;
  }

  static removePackage(lock: PackageLock, name: string): void {
    delete lock.packages[name];
  }

  static getPackage(lock: PackageLock, name: string): PackageLockEntry | undefined {
    return lock.packages[name];
  }

  static hasPackage(lock: PackageLock, name: string): boolean {
    return name in lock.packages;
  }

  static stringify(lock: PackageLock): string {
    return JSON.stringify(lock, null, 2);
  }

  static parse(content: string): PackageLock {
    return JSON.parse(content) as PackageLock;
  }
}
