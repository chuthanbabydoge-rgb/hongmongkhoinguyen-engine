import { System } from "./System.js";

export class SystemPriorityManager {
  private systems = new Map<number, System[]>();

  addSystem(system: System): void {
    const priority = system.priority;
    const list = this.systems.get(priority) ?? [];
    list.push(system);
    this.systems.set(priority, list);
  }

  removeSystem(systemId: string): void {
    for (const [priority, systems] of this.systems.entries()) {
      const index = systems.findIndex((s) => s.id === systemId);
      if (index !== -1) {
        systems.splice(index, 1);
        if (systems.length === 0) {
          this.systems.delete(priority);
        }
        break;
      }
    }
  }

  getSortedSystems(): System[] {
    const allSystems: System[] = [];
    const priorities = Array.from(this.systems.keys()).sort((a, b) => b - a);
    for (const priority of priorities) {
      const systems = this.systems.get(priority) ?? [];
      allSystems.push(...systems);
    }
    return allSystems;
  }

  getSystemsByPriority(priority: number): System[] {
    return this.systems.get(priority) ?? [];
  }

  clear(): void {
    this.systems.clear();
  }
}
