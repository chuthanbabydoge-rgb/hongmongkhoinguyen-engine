export interface Descriptor {
  binding: number;
  set: number;
  type: string;
  name: string;
  resource: unknown;
}

export class DescriptorManager {
  private descriptors = new Map<string, Descriptor>();

  addDescriptor(descriptor: Descriptor): void {
    const key = `${descriptor.set}_${descriptor.binding}`;
    this.descriptors.set(key, descriptor);
  }

  getDescriptor(set: number, binding: number): Descriptor | undefined {
    const key = `${set}_${binding}`;
    return this.descriptors.get(key);
  }

  listDescriptors(): Descriptor[] {
    return Array.from(this.descriptors.values());
  }

  listBySet(set: number): Descriptor[] {
    return Array.from(this.descriptors.values()).filter(d => d.set === set);
  }

  clear(): void {
    this.descriptors.clear();
  }
}
