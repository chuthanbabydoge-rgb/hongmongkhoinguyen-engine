import { AssetType } from "./AssetTypes.js";
import { AssetLocation } from "./AssetLocation.js";

export interface Asset {
  uuid: string;
  name: string;
  displayName: string;
  version: string;
  type: AssetType;
  author?: string;
  description?: string;
  tags: string[];
  license?: string;
  checksum: string;
  hash: string;
  size: number;
  mimeType?: string;
  createdAt: number;
  updatedAt: number;
  dependencies: string[];
  metadata: Record<string, unknown>;
  location: AssetLocation;
}
