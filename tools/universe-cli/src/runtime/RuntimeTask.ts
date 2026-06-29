export interface RuntimeTaskDefinition {
  id: string;
  name: string;
  description: string;
  priority?: number;
  enabled?: boolean;
}

export interface RuntimeContext {
  workspaceRoot: string;
  workspace?: unknown;
  framework?: string;
  modules: string[];
  plugins: string[];
  environment: Record<string, string | undefined>;
  configuration: Record<string, unknown>;
  apps: string[];
  services: string[];
  packages: string[];
}

export abstract class RuntimeTask {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly priority: number;
  readonly enabled: boolean;

  constructor(definition: RuntimeTaskDefinition) {
    this.id = definition.id;
    this.name = definition.name;
    this.description = definition.description;
    this.priority = definition.priority ?? 100;
    this.enabled = definition.enabled ?? true;
  }

  abstract validate(context: RuntimeContext): Promise<boolean>;
  abstract execute(context: RuntimeContext): Promise<void>;
  abstract rollback(context: RuntimeContext): Promise<void>;
  abstract dispose(context: RuntimeContext): Promise<void>;
}
