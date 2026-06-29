export type ECSCommand =
  | { type: "CreateEntity"; entityId: string }
  | { type: "DestroyEntity"; entityId: string }
  | { type: "AddComponent"; entityId: string; componentType: string; component: unknown }
  | { type: "RemoveComponent"; entityId: string; componentType: string }
  | { type: "SetComponent"; entityId: string; componentType: string; component: unknown }
  | { type: "CloneEntity"; sourceId: string; targetId: string };

export class ECSCommandBuffer {
  private commands: ECSCommand[] = [];

  createEntity(entityId: string): void {
    this.commands.push({ type: "CreateEntity", entityId });
  }

  destroyEntity(entityId: string): void {
    this.commands.push({ type: "DestroyEntity", entityId });
  }

  addComponent(entityId: string, componentType: string, component: unknown): void {
    this.commands.push({ type: "AddComponent", entityId, componentType, component });
  }

  removeComponent(entityId: string, componentType: string): void {
    this.commands.push({ type: "RemoveComponent", entityId, componentType });
  }

  setComponent(entityId: string, componentType: string, component: unknown): void {
    this.commands.push({ type: "SetComponent", entityId, componentType, component });
  }

  cloneEntity(sourceId: string, targetId: string): void {
    this.commands.push({ type: "CloneEntity", sourceId, targetId });
  }

  execute(): void {
    for (const command of this.commands) {
      this.processCommand(command);
    }
    this.commands = [];
  }

  private processCommand(command: ECSCommand): void {
    switch (command.type) {
      case "CreateEntity":
        // Process create entity
        break;
      case "DestroyEntity":
        // Process destroy entity
        break;
      case "AddComponent":
        // Process add component
        break;
      case "RemoveComponent":
        // Process remove component
        break;
      case "SetComponent":
        // Process set component
        break;
      case "CloneEntity":
        // Process clone entity
        break;
    }
  }

  clear(): void {
    this.commands = [];
  }

  getCommands(): ECSCommand[] {
    return [...this.commands];
  }
}
