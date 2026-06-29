export type EntityType = "player" | "npc" | "monster" | "vehicle" | "item" | "weapon" | "quest" | "building" | "portal" | "custom";

export type EntityTag = "player" | "npc" | "monster" | "vehicle" | "item" | "weapon" | "quest" | "building" | "portal" | "custom";

export type EntityLayer = "default" | "ui" | "player" | "npc" | "physics" | "trigger" | "water" | "sky" | "custom";

export interface EntityMetadata {
  id: string;
  uuid: string;
  name: string;
  displayName: string;
  type: EntityType;
  enabled: boolean;
  active: boolean;
  layer: EntityLayer;
  tags: EntityTag[];
  createdAt: string;
  updatedAt: string;
}

export interface Transform {
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number; w: number };
  scale: { x: number; y: number; z: number };
  matrix?: number[];
}

export interface Entity extends EntityMetadata {
  metadata: Record<string, unknown>;
  components: EntityComponent[];
  children: Entity[];
  parent: Entity | null;
  transform: Transform;
  validate(): boolean;
  save(): Promise<boolean>;
  load(): Promise<boolean>;
}

export interface EntityComponent {
  id: string;
  type: string;
  enabled: boolean;
  data: Record<string, unknown>;
  init(): void;
  update(deltaTime: number): void;
  destroy(): void;
}

export function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
