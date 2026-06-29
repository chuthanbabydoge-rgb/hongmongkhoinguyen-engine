import { Texture, TextureType, createTextureId, FilterMode, WrapMode } from "./Texture.js";

export interface ImportSettings {
  compression?: string;
  mipmaps?: boolean;
  sRGB?: boolean;
  generateNormal?: boolean;
  readable?: boolean;
  streaming?: boolean;
  maxSize?: number;
  quality?: number;
  platformOverride?: string;
}

export class TextureImporter {
  async import(path: string, type: TextureType, settings?: ImportSettings): Promise<Texture | null> {
    try {
      const texture: Texture = {
        id: createTextureId(),
        name: path.split("/").pop() ?? "unknown",
        type,
        format: "PNG",
        width: 1024,
        height: 1024,
        depth: 1,
        mipmaps: settings?.mipmaps ?? true,
        filterMode: "Bilinear",
        wrapMode: "Repeat",
        anisotropy: 4,
        sRGB: settings?.sRGB ?? true,
        readable: settings?.readable ?? false,
        streaming: settings?.streaming ?? false,
        path
      };
      return texture;
    } catch {
      return null;
    }
  }

  async importMultiple(paths: string[], type: TextureType, settings?: ImportSettings): Promise<Texture[]> {
    const textures: Texture[] = [];
    for (const path of paths) {
      const texture = await this.import(path, type, settings);
      if (texture) {
        textures.push(texture);
      }
    }
    return textures;
  }
}
