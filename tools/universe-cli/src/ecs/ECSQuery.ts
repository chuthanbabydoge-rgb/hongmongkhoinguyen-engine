import { ECSWorld, ECSQuery as IECSQuery } from "./ECS.js";

export class ECSQueryImpl implements IECSQuery {
  private withComponents: string[] = [];
  private withoutComponents: string[] = [];
  private anyComponents: string[] = [];
  private noneComponents: string[] = [];
  private allComponents: string[] = [];

  constructor(private world: ECSWorld) {
  }

  with(componentType: string): ECSQueryImpl {
    this.withComponents.push(componentType);
    return this;
  }

  without(componentType: string): ECSQueryImpl {
    this.withoutComponents.push(componentType);
    return this;
  }

  any(componentTypes: string[]): ECSQueryImpl {
    this.anyComponents.push(...componentTypes);
    return this;
  }

  none(componentTypes: string[]): ECSQueryImpl {
    this.noneComponents.push(...componentTypes);
    return this;
  }

  all(componentTypes: string[]): ECSQueryImpl {
    this.allComponents.push(...componentTypes);
    return this;
  }

  execute(): unknown[] {
    const results: unknown[] = [];

    for (const [entityId, entityComponents] of this.world.components.entries()) {
      let match = true;

      for (const comp of this.withComponents) {
        if (!entityComponents.has(comp)) {
          match = false;
          break;
        }
      }

      if (match) {
        for (const comp of this.withoutComponents) {
          if (entityComponents.has(comp)) {
            match = false;
            break;
          }
        }
      }

      if (match && this.anyComponents.length > 0) {
        match = this.anyComponents.some((comp) => entityComponents.has(comp));
      }

      if (match && this.noneComponents.length > 0) {
        match = !this.noneComponents.some((comp) => entityComponents.has(comp));
      }

      if (match && this.allComponents.length > 0) {
        match = this.allComponents.every((comp) => entityComponents.has(comp));
      }

      if (match) {
        results.push(this.world.entities.get(entityId));
      }
    }

    return results;
  }
}
