export type PartitionType = "grid" | "quad_tree" | "octree" | "custom";

export class WorldPartition {
  constructor(private readonly type: PartitionType) {}

  partition(world: unknown): unknown[] {
    switch (this.type) {
      case "grid":
        return this.gridPartition(world);
      case "quad_tree":
        return this.quadTreePartition(world);
      case "octree":
        return this.octreePartition(world);
      case "custom":
        return this.customPartition(world);
      default:
        return [];
    }
  }

  private gridPartition(world: unknown): unknown[] {
    return [];
  }

  private quadTreePartition(world: unknown): unknown[] {
    return [];
  }

  private octreePartition(world: unknown): unknown[] {
    return [];
  }

  private customPartition(world: unknown): unknown[] {
    return [];
  }
}
