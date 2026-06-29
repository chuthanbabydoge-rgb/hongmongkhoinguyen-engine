export type NavigationType = "navmesh" | "path" | "waypoint" | "region" | "portal";

export class WorldNavigation {
  constructor(private readonly type: NavigationType) {}

  build(world: unknown): void {
    switch (this.type) {
      case "navmesh":
        this.buildNavMesh(world);
        break;
      case "path":
        this.buildPath(world);
        break;
      case "waypoint":
        this.buildWaypoint(world);
        break;
      case "region":
        this.buildRegion(world);
        break;
      case "portal":
        this.buildPortal(world);
        break;
    }
  }

  private buildNavMesh(world: unknown): void {
    // Build navmesh
  }

  private buildPath(world: unknown): void {
    // Build path
  }

  private buildWaypoint(world: unknown): void {
    // Build waypoint
  }

  private buildRegion(world: unknown): void {
    // Build region navigation
  }

  private buildPortal(world: unknown): void {
    // Build portal navigation
  }
}
