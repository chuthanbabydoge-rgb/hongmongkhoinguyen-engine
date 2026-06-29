import { System } from "./System.js";

export class SystemRegistry {
  private systems = new Map<string, System>();

  register(system: System): void {
    this.systems.set(system.id, system);
  }

  unregister(systemId: string): void {
    this.systems.delete(systemId);
  }

  find(systemId: string): System | undefined {
    return this.systems.get(systemId);
  }

  list(): System[] {
    return Array.from(this.systems.values());
  }

  exists(systemId: string): boolean {
    return this.systems.has(systemId);
  }

  clear(): void {
    this.systems.clear();
  }
}
