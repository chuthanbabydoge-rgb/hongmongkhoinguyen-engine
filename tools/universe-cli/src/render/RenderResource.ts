export type ResourceType = "Texture" | "Buffer" | "RenderTarget" | "Sampler";

export interface RenderResource {
  id: string;
  type: ResourceType;
  handle: unknown;
  refCount: number;
}

export class RenderResourceManager {
  private resources = new Map<string, RenderResource>();

  addResource(resource: RenderResource): void {
    this.resources.set(resource.id, resource);
  }

  getResource(id: string): RenderResource | undefined {
    return this.resources.get(id);
  }

  removeResource(id: string): boolean {
    return this.resources.delete(id);
  }

  incrementRef(id: string): void {
    const resource = this.resources.get(id);
    if (resource) {
      resource.refCount++;
    }
  }

  decrementRef(id: string): void {
    const resource = this.resources.get(id);
    if (resource) {
      resource.refCount--;
      if (resource.refCount <= 0) {
        this.removeResource(id);
      }
    }
  }

  listResources(): RenderResource[] {
    return Array.from(this.resources.values());
  }
}
