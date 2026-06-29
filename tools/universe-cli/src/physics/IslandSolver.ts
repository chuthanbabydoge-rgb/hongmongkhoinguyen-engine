import { Rigidbody } from "./Rigidbody.js";
import { Constraint } from "./Constraint.js";
import { ContactManifold } from "./Narrowphase.js";

export class Island {
  bodies = new Set<Rigidbody>();
  manifolds = new Set<ContactManifold>();
  constraints = new Set<Constraint>();
}

export class IslandSolver {
  private islands = new Map<string, Island>();

  buildIslands(bodies: Rigidbody[], manifolds: ContactManifold[], constraints: Constraint[]): void {
    // Build islands based on connectivity
    const visited = new Set<string>();
    let islandId = 0;

    for (const body of bodies) {
      if (visited.has(body.id)) continue;

      const island = new Island();
      this.buildIslandDFS(body, island, bodies, manifolds, constraints, visited);
      this.islands.set(`island_${islandId++}`, island);
    }
  }

  private buildIslandDFS(
    body: Rigidbody,
    island: Island,
    bodies: Rigidbody[],
    manifolds: ContactManifold[],
    constraints: Constraint[],
    visited: Set<string>
  ): void {
    visited.add(body.id);
    island.bodies.add(body);

    // Find connected bodies through contacts
    for (const manifold of manifolds) {
      // Add connected bodies
    }

    // Find connected bodies through constraints
    for (const constraint of constraints) {
      if (constraint.bodyA === body.id || constraint.bodyB === body.id) {
        island.constraints.add(constraint);
      }
    }
  }

  solveIslands(dt: number): void {
    for (const island of this.islands.values()) {
      this.solveIsland(island, dt);
    }
  }

  private solveIsland(island: Island, dt: number): void {
    // Solve island independently
  }

  getIslands(): Island[] {
    return Array.from(this.islands.values());
  }

  clear(): void {
    this.islands.clear();
  }
}
