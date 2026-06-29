export interface WorldMetadata {
  id: string;
  name: string;
  displayName: string;
  version: string;
  author: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorldSettings {
  gravity: { x: number; y: number; z: number };
  ambientLight: { r: number; g: number; b: number };
  skybox?: string;
  fog?: {
    enabled: boolean;
    density: number;
    color: { r: number; g: number; b: number };
  };
  streamingEnabled: boolean;
  streamingDistance: number;
}

export interface WorldEnvironment {
  gravity: { x: number; y: number; z: number };
  ambientLight: { r: number; g: number; b: number };
  skybox: string;
  fog: {
    enabled: boolean;
    density: number;
    color: { r: number; g: number; b: number };
  };
  wind: { x: number; y: number; z: number };
  temperature: number;
}

export interface World extends WorldMetadata {
  metadata: Record<string, unknown>;
  settings: WorldSettings;
  scenes: string[];
  regions: WorldRegion[];
  environment: WorldEnvironment;
  validate(): boolean;
  save(): Promise<boolean>;
  load(): Promise<boolean>;
}

export interface WorldRegion {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  sectors: WorldSector[];
  scenes: string[];
}

export interface WorldSector {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  chunks: WorldChunk[];
  scenes: string[];
}

export interface WorldChunk {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  scenes: string[];
  loaded: boolean;
  active: boolean;
  visible: boolean;
}

export interface WorldLOD {
  level: "near" | "medium" | "far" | "ultra_far";
  distance: number;
  quality: number;
}
