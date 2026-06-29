export enum DebugMode {
  None = "none",
  Wireframe = "wireframe",
  AABB = "aabb",
  Collider = "collider",
  Contact = "contact",
  Constraint = "constraint",
  Velocity = "velocity",
  CenterOfMass = "centerOfMass",
  Sleeping = "sleeping"
}

export class PhysicsDebugger {
  private enabled = false;
  private modes = new Set<DebugMode>();

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setMode(mode: DebugMode, enabled: boolean): void {
    if (enabled) {
      this.modes.add(mode);
    } else {
      this.modes.delete(mode);
    }
  }

  hasMode(mode: DebugMode): boolean {
    return this.modes.has(mode);
  }

  getModes(): DebugMode[] {
    return Array.from(this.modes);
  }

  clearModes(): void {
    this.modes.clear();
  }

  drawWireframe(): void {
    if (this.enabled && this.modes.has(DebugMode.Wireframe)) {
      // Draw wireframe
    }
  }

  drawAABB(): void {
    if (this.enabled && this.modes.has(DebugMode.AABB)) {
      // Draw AABB
    }
  }

  drawCollider(): void {
    if (this.enabled && this.modes.has(DebugMode.Collider)) {
      // Draw collider
    }
  }

  drawContact(): void {
    if (this.enabled && this.modes.has(DebugMode.Contact)) {
      // Draw contact points
    }
  }

  drawConstraint(): void {
    if (this.enabled && this.modes.has(DebugMode.Constraint)) {
      // Draw constraints
    }
  }

  drawVelocity(): void {
    if (this.enabled && this.modes.has(DebugMode.Velocity)) {
      // Draw velocity vectors
    }
  }

  drawCenterOfMass(): void {
    if (this.enabled && this.modes.has(DebugMode.CenterOfMass)) {
      // Draw center of mass
    }
  }

  drawSleeping(): void {
    if (this.enabled && this.modes.has(DebugMode.Sleeping)) {
      // Draw sleeping state
    }
  }

  render(): void {
    if (!this.enabled) return;

    for (const mode of this.modes) {
      switch (mode) {
        case DebugMode.Wireframe:
          this.drawWireframe();
          break;
        case DebugMode.AABB:
          this.drawAABB();
          break;
        case DebugMode.Collider:
          this.drawCollider();
          break;
        case DebugMode.Contact:
          this.drawContact();
          break;
        case DebugMode.Constraint:
          this.drawConstraint();
          break;
        case DebugMode.Velocity:
          this.drawVelocity();
          break;
        case DebugMode.CenterOfMass:
          this.drawCenterOfMass();
          break;
        case DebugMode.Sleeping:
          this.drawSleeping();
          break;
      }
    }
  }
}
