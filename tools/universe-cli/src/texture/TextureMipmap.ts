export interface MipmapLevel {
  level: number;
  width: number;
  height: number;
  data?: ArrayBuffer;
}

export class TextureMipmapGenerator {
  static generateMipmaps(
    width: number,
    height: number,
    maxLevels: number = 0
  ): MipmapLevel[] {
    const levels: MipmapLevel[] = [];
    let currentWidth = width;
    let currentHeight = height;
    let level = 0;

    while (currentWidth > 1 || currentHeight > 1) {
      levels.push({
        level,
        width: currentWidth,
        height: currentHeight
      });

      currentWidth = Math.max(1, Math.floor(currentWidth / 2));
      currentHeight = Math.max(1, Math.floor(currentHeight / 2));
      level++;

      if (maxLevels > 0 && level >= maxLevels) {
        break;
      }
    }

    return levels;
  }

  static calculateMipmapCount(width: number, height: number): number {
    const maxDimension = Math.max(width, height);
    return Math.floor(Math.log2(maxDimension)) + 1;
  }

  static getMipmapSize(baseSize: number, level: number): number {
    return Math.max(1, Math.floor(baseSize / Math.pow(2, level)));
  }
}
