import { EditorWindow } from "./EditorWindow.js";
import { DockPosition } from "./EditorLayout.js";

export interface DockZone {
  id: string;
  position: DockPosition;
  x: number;
  y: number;
  width: number;
  height: number;
  windows: EditorWindow[];
}

export class EditorDocking {
  private dockZones: Map<string, DockZone>;
  private floatingWindows: EditorWindow[];

  constructor() {
    this.dockZones = new Map();
    this.floatingWindows = [];
    this.initializeDockZones();
  }

  private initializeDockZones(): void {
    this.createDockZone("left", DockPosition.Left, 0, 0, 300, 600);
    this.createDockZone("right", DockPosition.Right, 500, 0, 300, 600);
    this.createDockZone("top", DockPosition.Top, 0, 0, 800, 200);
    this.createDockZone("bottom", DockPosition.Bottom, 0, 400, 800, 200);
    this.createDockZone("center", DockPosition.Center, 300, 200, 200, 200);
  }

  private createDockZone(id: string, position: DockPosition, x: number, y: number, width: number, height: number): void {
    this.dockZones.set(id, {
      id,
      position,
      x,
      y,
      width,
      height,
      windows: []
    });
  }

  dockLeft(window: EditorWindow): void {
    this.dockWindow(window, "left");
  }

  dockRight(window: EditorWindow): void {
    this.dockWindow(window, "right");
  }

  dockTop(window: EditorWindow): void {
    this.dockWindow(window, "top");
  }

  dockBottom(window: EditorWindow): void {
    this.dockWindow(window, "bottom");
  }

  dockCenter(window: EditorWindow): void {
    this.dockWindow(window, "center");
  }

  private dockWindow(window: EditorWindow, zoneId: string): void {
    const zone = this.dockZones.get(zoneId);
    if (zone) {
      window.setFloating(false);
      window.setPosition(zone.x, zone.y);
      window.setSize(zone.width, zone.height);
      zone.windows.push(window);
    }
  }

  floatWindow(window: EditorWindow, x: number, y: number): void {
    window.setFloating(true);
    window.setPosition(x, y);
    this.floatingWindows.push(window);
  }

  undockWindow(window: EditorWindow): void {
    this.dockZones.forEach(zone => {
      const index = zone.windows.indexOf(window);
      if (index !== -1) {
        zone.windows.splice(index, 1);
      }
    });

    const floatIndex = this.floatingWindows.indexOf(window);
    if (floatIndex !== -1) {
      this.floatingWindows.splice(floatIndex, 1);
    }
  }

  splitVertical(zoneId: string): void {
    const zone = this.dockZones.get(zoneId);
    if (zone) {
      zone.height /= 2;
    }
  }

  splitHorizontal(zoneId: string): void {
    const zone = this.dockZones.get(zoneId);
    if (zone) {
      zone.width /= 2;
    }
  }

  createTabGroup(zoneId: string): void {
  }

  getDockZone(id: string): DockZone | undefined {
    return this.dockZones.get(id);
  }

  getDockZones(): DockZone[] {
    return Array.from(this.dockZones.values());
  }

  getFloatingWindows(): EditorWindow[] {
    return this.floatingWindows;
  }

  clear(): void {
    this.dockZones.clear();
    this.floatingWindows = [];
    this.initializeDockZones();
  }
}
