import { ReplicationEntity } from "./ReplicationEntity.js";
import { ReplicationComponent } from "./ReplicationComponent.js";

export class ReplicationRegistry {
  private entities = new Map<string, ReplicationEntity>();
  private components = new Map<string, ReplicationComponent>();

  registerEntity(entity: ReplicationEntity): void {
    this.entities.set(entity.id, entity);
  }

  unregisterEntity(id: string): void {
    this.entities.delete(id);
  }

  getEntity(id: string): ReplicationEntity | undefined {
    return this.entities.get(id);
  }

  getAllEntities(): ReplicationEntity[] {
    return Array.from(this.entities.values());
  }

  registerComponent(component: ReplicationComponent): void {
    this.components.set(component.id, component);
  }

  unregisterComponent(id: string): void {
    this.components.delete(id);
  }

  getComponent(id: string): ReplicationComponent | undefined {
    return this.components.get(id);
  }

  getAllComponents(): ReplicationComponent[] {
    return Array.from(this.components.values());
  }

  clear(): void {
    this.entities.clear();
    this.components.clear();
  }

  getEntityCount(): number {
    return this.entities.size;
  }

  getComponentCount(): number {
    return this.components.size;
  }
}
