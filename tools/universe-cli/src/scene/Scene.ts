export interface SceneMetadata {
  id: string;
  name: string;
  version: string;
  author: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SceneSettings {
  gravity: { x: number; y: number; z: number };
  ambientLight: { r: number; g: number; b: number };
  skybox?: string;
  fog?: {
    enabled: boolean;
    density: number;
    color: { r: number; g: number; b: number };
  };
}

export interface Scene extends SceneMetadata {
  rootNode: SceneNode;
  metadata: Record<string, unknown>;
  settings: SceneSettings;
  validate(): boolean;
  save(): Promise<boolean>;
  load(): Promise<boolean>;
}

export interface SceneNode {
  id: string;
  name: string;
  parentId: string | null;
  children: SceneNode[];
  components: SceneComponent[];
  enabled: boolean;
  active: boolean;
  transform: Transform;
  addChild(node: SceneNode): void;
  removeChild(nodeId: string): void;
  findChild(id: string): SceneNode | undefined;
  findByName(name: string): SceneNode | undefined;
  clone(): SceneNode;
  destroy(): void;
}

export interface Transform {
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number; w: number };
  scale: { x: number; y: number; z: number };
}

export interface SceneComponent {
  id: string;
  type: string;
  enabled: boolean;
  data: Record<string, unknown>;
  init(): void;
  update(deltaTime: number): void;
  destroy(): void;
}
