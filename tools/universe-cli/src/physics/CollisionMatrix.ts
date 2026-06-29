export class CollisionMatrix {
  private static readonly MAX_LAYERS = 32;
  private matrix: number[][];

  constructor() {
    this.matrix = [];
    for (let i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
      this.matrix[i] = [];
      for (let j = 0; j < CollisionMatrix.MAX_LAYERS; j++) {
        this.matrix[i][j] = 1; // All layers collide by default
      }
    }
  }

  setCollision(layerA: number, layerB: number, collide: boolean): void {
    if (layerA < 0 || layerA >= CollisionMatrix.MAX_LAYERS) return;
    if (layerB < 0 || layerB >= CollisionMatrix.MAX_LAYERS) return;
    
    this.matrix[layerA][layerB] = collide ? 1 : 0;
    this.matrix[layerB][layerA] = collide ? 1 : 0;
  }

  getCollision(layerA: number, layerB: number): boolean {
    if (layerA < 0 || layerA >= CollisionMatrix.MAX_LAYERS) return false;
    if (layerB < 0 || layerB >= CollisionMatrix.MAX_LAYERS) return false;
    
    return this.matrix[layerA][layerB] === 1;
  }

  ignoreLayer(layer: number): void {
    if (layer < 0 || layer >= CollisionMatrix.MAX_LAYERS) return;
    
    for (let i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
      this.matrix[layer][i] = 0;
      this.matrix[i][layer] = 0;
    }
  }

  getLayerMask(layer: number): number {
    if (layer < 0 || layer >= CollisionMatrix.MAX_LAYERS) return 0;
    
    let mask = 0;
    for (let i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
      if (this.matrix[layer][i] === 1) {
        mask |= (1 << i);
      }
    }
    return mask;
  }

  clear(): void {
    for (let i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
      for (let j = 0; j < CollisionMatrix.MAX_LAYERS; j++) {
        this.matrix[i][j] = 1;
      }
    }
  }
}
