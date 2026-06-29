export interface Resource {
  id: string;
  name: string;
  type: string;
  handle: unknown;
  bound: boolean;
}

export class ResourceManager {
  private resources = new Map<string, Resource>();

  addResource(resource: Resource): void {
    this.resources.set(resource.id, resource);
  }

  getResource(id: string): Resource | undefined {
    return this.resources.get(id);
  }

  bindResource(id: string): void {
    const resource = this.resources.get(id);
    if (resource) {
      resource.bound = true;
    }
  }

  unbindResource(id: string): void {
    const resource = this.resources.get(id);
    if (resource) {
      resource.bound = false;
    }
  }

  listResources(): Resource[] {
    return Array.from(this.resources.values());
  }

  clear(): void {
    this.resources.clear();
  }
}
