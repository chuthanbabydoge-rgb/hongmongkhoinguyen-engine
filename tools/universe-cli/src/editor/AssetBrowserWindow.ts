import { EditorWindow } from "./EditorWindow.js";

export interface AssetItem {
  id: string;
  name: string;
  type: string;
  path: string;
  tags: string[];
  thumbnail: string;
}

export class AssetBrowserWindow extends EditorWindow {
  private items: Map<string, AssetItem>;
  private folders: string[];
  private currentFolder: string;
  private searchQuery: string;
  private selectedTags: Set<string>;

  constructor() {
    super("asset-browser", "Asset Browser");
    this.items = new Map();
    this.folders = [];
    this.currentFolder = "";
    this.searchQuery = "";
    this.selectedTags = new Set();
  }

  addItem(item: AssetItem): void {
    this.items.set(item.id, item);
  }

  removeItem(id: string): void {
    this.items.delete(id);
  }

  getItem(id: string): AssetItem | undefined {
    return this.items.get(id);
  }

  getItems(): AssetItem[] {
    return Array.from(this.items.values());
  }

  getFolders(): string[] {
    return this.folders;
  }

  addFolder(path: string): void {
    if (!this.folders.includes(path)) {
      this.folders.push(path);
    }
  }

  removeFolder(path: string): void {
    const index = this.folders.indexOf(path);
    if (index !== -1) {
      this.folders.splice(index, 1);
    }
  }

  getCurrentFolder(): string {
    return this.currentFolder;
  }

  setCurrentFolder(path: string): void {
    this.currentFolder = path;
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  getSearchQuery(): string {
    return this.searchQuery;
  }

  addTag(tag: string): void {
    this.selectedTags.add(tag);
  }

  removeTag(tag: string): void {
    this.selectedTags.delete(tag);
  }

  getSelectedTags(): string[] {
    return Array.from(this.selectedTags);
  }

  getFilteredItems(): AssetItem[] {
    let filtered = this.getItems();

    if (this.searchQuery) {
      const lowerQuery = this.searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(lowerQuery) ||
        item.path.toLowerCase().includes(lowerQuery)
      );
    }

    if (this.selectedTags.size > 0) {
      filtered = filtered.filter(item =>
        item.tags.some(tag => this.selectedTags.has(tag))
      );
    }

    return filtered;
  }

  importAsset(path: string): void {
  }

  exportAsset(id: string, path: string): void {
  }

  renameAsset(id: string, newName: string): void {
    const item = this.items.get(id);
    if (item) {
      item.name = newName;
    }
  }

  moveAsset(id: string, newPath: string): void {
    const item = this.items.get(id);
    if (item) {
      item.path = newPath;
    }
  }

  duplicateAsset(id: string): string {
    const item = this.items.get(id);
    if (!item) {
      return "";
    }
    const newId = `${id}_copy`;
    const newItem: AssetItem = {
      ...item,
      id: newId,
      name: `${item.name} (Copy)`
    };
    this.items.set(newId, newItem);
    return newId;
  }

  deleteAsset(id: string): void {
    this.items.delete(id);
  }

  clear(): void {
    this.items.clear();
    this.folders = [];
    this.currentFolder = "";
    this.searchQuery = "";
    this.selectedTags.clear();
  }

  render(): void {
  }

  clone(): AssetBrowserWindow {
    const cloned = new AssetBrowserWindow();
    this.items.forEach((item, id) => {
      cloned.items.set(id, { ...item, tags: [...item.tags] });
    });
    cloned.folders = [...this.folders];
    cloned.setCurrentFolder(this.currentFolder);
    cloned.setSearchQuery(this.searchQuery);
    this.selectedTags.forEach(tag => cloned.addTag(tag));
    return cloned;
  }
}
