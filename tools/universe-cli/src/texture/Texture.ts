export type TextureType =
  | "Diffuse"
  | "Albedo"
  | "BaseColor"
  | "Normal"
  | "Height"
  | "Displacement"
  | "Specular"
  | "Metallic"
  | "Roughness"
  | "AO"
  | "Emission"
  | "Opacity"
  | "Mask"
  | "Noise"
  | "HDR"
  | "CubeMap"
  | "Volume"
  | "Array"
  | "Atlas"
  | "RenderTexture"
  | "Depth"
  | "Custom";

export type TextureFormat =
  | "PNG"
  | "JPG"
  | "JPEG"
  | "DDS"
  | "KTX"
  | "KTX2"
  | "TGA"
  | "BMP"
  | "EXR"
  | "HDR"
  | "WEBP"
  | "ASTC"
  | "BC1"
  | "BC3"
  | "BC5"
  | "BC7"
  | "ETC2"
  | "PVRTC";

export type FilterMode = "Point" | "Bilinear" | "Trilinear" | "Anisotropic";
export type WrapMode = "Repeat" | "Clamp" | "Mirror" | "Border";

export interface Texture {
  id: string;
  name: string;
  type: TextureType;
  format: TextureFormat;
  width: number;
  height: number;
  depth: number;
  mipmaps: boolean;
  filterMode: FilterMode;
  wrapMode: WrapMode;
  anisotropy: number;
  sRGB: boolean;
  readable: boolean;
  streaming: boolean;
  path: string;
}

export function createTextureId(): string {
  return `texture_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
