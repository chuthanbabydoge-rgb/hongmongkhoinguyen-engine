export interface Include {
  id: string;
  path: string;
  source: string;
  included: boolean;
}

export class IncludeManager {
  private includes = new Map<string, Include>();

  addInclude(include: Include): void {
    this.includes.set(include.id, include);
  }

  getInclude(id: string): Include | undefined {
    return this.includes.get(id);
  }

  findByPath(path: string): Include | undefined {
    return Array.from(this.includes.values()).find(i => i.path === path);
  }

  listIncludes(): Include[] {
    return Array.from(this.includes.values());
  }

  clear(): void {
    this.includes.clear();
  }
}
