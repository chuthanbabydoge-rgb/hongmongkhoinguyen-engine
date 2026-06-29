export interface ComponentMetadata {
  id: string;
  type: string;
  version: string;
  createdAt: string;
  updatedAt: string;
  author?: string;
  description?: string;
}

export class ComponentMetadataManager {
  private metadata = new Map<string, ComponentMetadata>();

  set(componentId: string, metadata: ComponentMetadata): void {
    this.metadata.set(componentId, metadata);
  }

  get(componentId: string): ComponentMetadata | undefined {
    return this.metadata.get(componentId);
  }

  remove(componentId: string): void {
    this.metadata.delete(componentId);
  }

  clear(): void {
    this.metadata.clear();
  }
}
