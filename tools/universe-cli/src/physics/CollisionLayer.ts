export class CollisionLayer {
  private static readonly MAX_LAYERS = 32;
  private layers = new Map<number, string>();

  constructor() {
    // Initialize default layers
    this.layers.set(0, "Default");
    this.layers.set(1, "Static");
    this.layers.set(2, "Dynamic");
    this.layers.set(3, "Kinematic");
    this.layers.set(4, "Trigger");
    this.layers.set(5, "Player");
    this.layers.set(6, "Enemy");
    this.layers.set(7, "Projectile");
  }

  addLayer(layer: number, name: string): boolean {
    if (layer < 0 || layer >= CollisionLayer.MAX_LAYERS) {
      return false;
    }
    this.layers.set(layer, name);
    return true;
  }

  removeLayer(layer: number): boolean {
    return this.layers.delete(layer);
  }

  getLayerName(layer: number): string | undefined {
    return this.layers.get(layer);
  }

  getLayerIndex(name: string): number | undefined {
    for (const [index, layerName] of this.layers.entries()) {
      if (layerName === name) {
        return index;
      }
    }
    return undefined;
  }

  getLayers(): Map<number, string> {
    return new Map(this.layers);
  }

  getMaxLayers(): number {
    return CollisionLayer.MAX_LAYERS;
  }

  clear(): void {
    this.layers.clear();
  }
}
