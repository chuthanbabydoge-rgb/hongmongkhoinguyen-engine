export type CompressionFormat =
  | "none"
  | "bc1"
  | "bc2"
  | "bc3"
  | "bc4"
  | "bc5"
  | "bc6h"
  | "bc7"
  | "etc1"
  | "etc2"
  | "astc4x4"
  | "astc6x6"
  | "astc8x8"
  | "pvr";

export interface CompressionFlags {
  format: CompressionFormat;
  quality: "low" | "medium" | "high" | "lossless";
  srgb: boolean;
  alpha: boolean;
}

export class TextureCompression {
  static getSupportedFormats(): CompressionFormat[] {
    return [
      "none",
      "bc1",
      "bc2",
      "bc3",
      "bc4",
      "bc5",
      "bc6h",
      "bc7",
      "etc1",
      "etc2",
      "astc4x4",
      "astc6x6",
      "astc8x8",
      "pvr"
    ];
  }

  static isFormatSupported(format: CompressionFormat): boolean {
    return this.getSupportedFormats().includes(format);
  }

  static getCompressionRatio(format: CompressionFormat): number {
    switch (format) {
      case "none":
        return 1;
      case "bc1":
      case "bc4":
      case "etc1":
        return 6;
      case "bc2":
      case "bc3":
      case "bc5":
      case "etc2":
        return 4;
      case "bc6h":
      case "bc7":
        return 3;
      case "astc4x4":
        return 6;
      case "astc6x6":
        return 4;
      case "astc8x8":
        return 3;
      case "pvr":
        return 4;
      default:
        return 1;
    }
  }

  static estimateCompressedSize(
    width: number,
    height: number,
    format: CompressionFormat
  ): number {
    const ratio = this.getCompressionRatio(format);
    return Math.ceil((width * height * 4) / ratio);
  }
}
