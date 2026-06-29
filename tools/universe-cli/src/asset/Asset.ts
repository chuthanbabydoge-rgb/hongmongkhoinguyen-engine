export interface AssetMetadata {
  id: string;
  name: string;
  type: AssetType;
  version: string;
  author: string;
  description?: string;
  tags: string[];
  source: string;
  output: string;
  compression: string;
  platform: string;
  dependencies: string[];
  createdAt: string;
  updatedAt: string;
}

export type AssetType = 
  | "texture"
  | "image"
  | "material"
  | "shader"
  | "mesh"
  | "model"
  | "animation"
  | "skeleton"
  | "audio"
  | "music"
  | "voice"
  | "video"
  | "movie"
  | "scene"
  | "world"
  | "terrain"
  | "level"
  | "prefab"
  | "particle"
  | "physics"
  | "navigation"
  | "ai"
  | "behaviortree"
  | "dialogue"
  | "localization"
  | "font"
  | "sprite"
  | "atlas"
  | "ui"
  | "script"
  | "config"
  | "database"
  | "savedata"
  | "package"
  | "custom";

export interface Asset extends AssetMetadata {
  validate(): boolean;
  compile(): Promise<boolean>;
  optimize(): Promise<boolean>;
}
