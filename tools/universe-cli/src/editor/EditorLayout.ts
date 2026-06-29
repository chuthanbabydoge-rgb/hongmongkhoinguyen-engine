import { EditorWindow } from "./EditorWindow.js";

export interface LayoutData {
  name: string;
  windows: WindowLayout[];
}

export interface WindowLayout {
  windowId: string;
  dockPosition: DockPosition;
  x: number;
  y: number;
  width: number;
  height: number;
  floating: boolean;
}

export enum DockPosition {
  Left,
  Right,
  Top,
  Bottom,
  Center,
  Floating
}

export class EditorLayout {
  private layouts: Map<string, LayoutData>;
  private currentLayout: string | null;

  constructor() {
    this.layouts = new Map();
    this.currentLayout = null;
  }

  saveLayout(name: string, windows: EditorWindow[]): void {
    const windowLayouts: WindowLayout[] = windows.map(window => {
      const pos = window.getPosition();
      const size = window.getSize();
      return {
        windowId: window.getId(),
        dockPosition: DockPosition.Center,
        x: pos.x,
        y: pos.y,
        width: size.width,
        height: size.height,
        floating: window.isFloating()
      };
    });

    this.layouts.set(name, {
      name,
      windows: windowLayouts
    });

    this.currentLayout = name;
  }

  loadLayout(name: string): LayoutData | null {
    const layout = this.layouts.get(name);
    if (layout) {
      this.currentLayout = name;
      return layout;
    }
    return null;
  }

  getCurrentLayout(): string | null {
    return this.currentLayout;
  }

  resetLayout(): void {
    this.currentLayout = null;
  }

  exportLayout(name: string): string {
    const layout = this.layouts.get(name);
    if (!layout) {
      return "";
    }
    return JSON.stringify(layout);
  }

  importLayout(data: string, name: string): boolean {
    try {
      const layout: LayoutData = JSON.parse(data);
      this.layouts.set(name, layout);
      this.currentLayout = name;
      return true;
    } catch {
      return false;
    }
  }

  getLayoutNames(): string[] {
    return Array.from(this.layouts.keys());
  }

  hasLayout(name: string): boolean {
    return this.layouts.has(name);
  }

  deleteLayout(name: string): void {
    this.layouts.delete(name);
    if (this.currentLayout === name) {
      this.currentLayout = null;
    }
  }

  clear(): void {
    this.layouts.clear();
    this.currentLayout = null;
  }
}
