export interface System {
  id: string;
  name: string;
  priority: number;
  enabled: boolean;
  init(): void;
  update(deltaTime: number): void;
  destroy(): void;
}

export function createSystemId(): string {
  return `sys_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
