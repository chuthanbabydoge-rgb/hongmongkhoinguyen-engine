export interface MenuItem {
  id: string;
  label: string;
  shortcut: string;
  enabled: boolean;
  checked: boolean;
  action: () => void;
  children: MenuItem[];
}

export class EditorMenu {
  private menus: Map<string, MenuItem[]>;

  constructor() {
    this.menus = new Map();
    this.initializeDefaultMenus();
  }

  private initializeDefaultMenus(): void {
    this.menus.set("File", [
      { id: "new", label: "New Project", shortcut: "Ctrl+N", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "open", label: "Open Project", shortcut: "Ctrl+O", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "save", label: "Save", shortcut: "Ctrl+S", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "saveAll", label: "Save All", shortcut: "Ctrl+Shift+S", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "build", label: "Build", shortcut: "Ctrl+B", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Edit", [
      { id: "undo", label: "Undo", shortcut: "Ctrl+Z", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "redo", label: "Redo", shortcut: "Ctrl+Y", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "cut", label: "Cut", shortcut: "Ctrl+X", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "copy", label: "Copy", shortcut: "Ctrl+C", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "paste", label: "Paste", shortcut: "Ctrl+V", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "delete", label: "Delete", shortcut: "Delete", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Assets", [
      { id: "import", label: "Import", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "export", label: "Export", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "refresh", label: "Refresh", shortcut: "F5", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("GameObject", [
      { id: "createEmpty", label: "Create Empty", shortcut: "Ctrl+Shift+N", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Component", [
      { id: "add", label: "Add Component", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Window", [
      { id: "hierarchy", label: "Hierarchy", shortcut: "Ctrl+4", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "inspector", label: "Inspector", shortcut: "Ctrl+3", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "scene", label: "Scene", shortcut: "Ctrl+1", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "game", label: "Game", shortcut: "Ctrl+2", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "console", label: "Console", shortcut: "Ctrl+Shift+C", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "profiler", label: "Profiler", shortcut: "Ctrl+7", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Tools", [
      { id: "preferences", label: "Preferences", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Build", [
      { id: "buildSettings", label: "Build Settings", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] }
    ]);

    this.menus.set("Help", [
      { id: "documentation", label: "Documentation", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] },
      { id: "about", label: "About", shortcut: "", enabled: true, checked: false, action: () => {}, children: [] }
    ]);
  }

  addMenu(name: string, items: MenuItem[]): void {
    this.menus.set(name, items);
  }

  removeMenu(name: string): void {
    this.menus.delete(name);
  }

  getMenu(name: string): MenuItem[] | undefined {
    return this.menus.get(name);
  }

  getMenuNames(): string[] {
    return Array.from(this.menus.keys());
  }

  executeMenuItem(menuName: string, itemId: string): boolean {
    const menu = this.menus.get(menuName);
    if (!menu) {
      return false;
    }
    const item = this.findMenuItem(menu, itemId);
    if (item && item.enabled) {
      item.action();
      return true;
    }
    return false;
  }

  private findMenuItem(items: MenuItem[], id: string): MenuItem | undefined {
    for (const item of items) {
      if (item.id === id) {
        return item;
      }
      if (item.children.length > 0) {
        const found = this.findMenuItem(item.children, id);
        if (found) {
          return found;
        }
      }
    }
    return undefined;
  }

  setItemEnabled(menuName: string, itemId: string, enabled: boolean): void {
    const menu = this.menus.get(menuName);
    if (menu) {
      const item = this.findMenuItem(menu, itemId);
      if (item) {
        item.enabled = enabled;
      }
    }
  }

  setItemChecked(menuName: string, itemId: string, checked: boolean): void {
    const menu = this.menus.get(menuName);
    if (menu) {
      const item = this.findMenuItem(menu, itemId);
      if (item) {
        item.checked = checked;
      }
    }
  }

  clear(): void {
    this.menus.clear();
  }
}
