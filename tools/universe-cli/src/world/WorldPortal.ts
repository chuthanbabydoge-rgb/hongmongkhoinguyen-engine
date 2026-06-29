export type PortalType = "scene" | "world" | "region";

export interface WorldPortal {
  id: string;
  name: string;
  type: PortalType;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  target: string;
  targetPosition: { x: number; y: number; z: number };
  enabled: boolean;
}

export class WorldPortalManager {
  private portals = new Map<string, WorldPortal>();

  addPortal(portal: WorldPortal): void {
    this.portals.set(portal.id, portal);
  }

  removePortal(id: string): void {
    this.portals.delete(id);
  }

  getPortal(id: string): WorldPortal | undefined {
    return this.portals.get(id);
  }

  getPortalsByType(type: PortalType): WorldPortal[] {
    return Array.from(this.portals.values()).filter((p) => p.type === type);
  }

  getAllPortals(): WorldPortal[] {
    return Array.from(this.portals.values());
  }

  enablePortal(id: string): void {
    const portal = this.portals.get(id);
    if (portal) {
      portal.enabled = true;
    }
  }

  disablePortal(id: string): void {
    const portal = this.portals.get(id);
    if (portal) {
      portal.enabled = false;
    }
  }
}
