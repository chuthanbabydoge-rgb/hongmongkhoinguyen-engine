export interface Component {
  id: string;
  type: string;
  enabled: boolean;
  data: Record<string, unknown>;
  init(): void;
  update(deltaTime: number): void;
  destroy(): void;
}

export interface ComponentData {
  [key: string]: unknown;
}

export function createComponentId(): string {
  return `comp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
