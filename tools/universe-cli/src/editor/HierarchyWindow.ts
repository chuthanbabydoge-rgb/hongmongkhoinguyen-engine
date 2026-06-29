import { EditorWindow } from "./EditorWindow.js";

export interface HierarchyItem {
  id: string;
  name: string;
  type: "world" | "scene" | "entity" | "prefab";
  parentId: string | null;
  children: string[];
  expanded: boolean;
}

export class HierarchyWindow extends EditorWindow {
  private items: Map<string, HierarchyItem>;
  private searchQuery: string;

  constructor() {
    super("hierarchy", "Hierarchy");
    this.items = new Map();
    this.searchQuery = "";
  }

  addItem(item: HierarchyItem): void {
    this.items.set(item.id, item);
  }

  removeItem(id: string): void {
    this.items.delete(id);
  }

  getItem(id: string): HierarchyItem | undefined {
    return this.items.get(id);
  }

  getItems(): HierarchyItem[] {
    return Array.from(this.items.values());
  }

  renameItem(id: string, newName: string): void {
    const item = this.items.get(id);
    if (item) {
      item.name = newName;
    }
  }

  deleteItem(id: string): void {
    this.items.delete(id);
  }

  duplicateItem(id: string): string {
    const item = this.items.get(id);
    if (!item) {
      return "";
    }
    const newId = `${id}_copy`;
    const newItem: HierarchyItem = {
      ...item,
      id: newId,
      name: `${item.name} (Copy)`
    };
    this.items.set(newId, newItem);
    return newId;
  }

  reparentItem(itemId: string, newParentId: string | null): void {
    const item = this.items.get(itemId);
    if (!item) {
      return;
    }

    const oldParent = item.parentId ? this.items.get(item.parentId) : null;
    if (oldParent) {
      const index = oldParent.children.indexOf(itemId);
      if (index !== -1) {
        oldParent.children.splice(index, 1);
      }
    }

    item.parentId = newParentId;

    if (newParentId) {
      const newParent = this.items.get(newParentId);
      if (newParent) {
        newParent.children.push(itemId);
      }
    }
  }

  expandItem(id: string): void {
    const item = this.items.get(id);
    if (item) {
      item.expanded = true;
    }
  }

  collapseItem(id: string): void {
    const item = this.items.get(id);
    if (item) {
      item.expanded = false;
    }
  }

  toggleExpansion(id: string): void {
    const item = this.items.get(id);
    if (item) {
      item.expanded = !item.expanded;
    }
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  getSearchQuery(): string {
    return this.searchQuery;
  }

  getFilteredItems(): HierarchyItem[] {
    if (!this.searchQuery) {
      return this.getItems();
    }
    const lowerQuery = this.searchQuery.toLowerCase();
    return this.getItems().filter(item => 
      item.name.toLowerCase().includes(lowerQuery)
    );
  }

  clear(): void {
    this.items.clear();
    this.searchQuery = "";
  }

  render(): void {
  }

  clone(): HierarchyWindow {
    const cloned = new HierarchyWindow();
    this.items.forEach((item, id) => {
      cloned.items.set(id, { ...item });
    });
    cloned.setSearchQuery(this.searchQuery);
    return cloned;
  }
}
