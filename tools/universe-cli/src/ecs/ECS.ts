export interface ECSWorld {
  id: string;
  name: string;
  entities: Map<string, unknown>;
  components: Map<string, Map<string, unknown>>;
  systems: unknown[];
}

export interface ECSQuery {
  with(componentType: string): ECSQuery;
  without(componentType: string): ECSQuery;
  any(componentTypes: string[]): ECSQuery;
  none(componentTypes: string[]): ECSQuery;
  all(componentTypes: string[]): ECSQuery;
  execute(): unknown[];
}

export function createECSWorldId(): string {
  return `ecs_world_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
