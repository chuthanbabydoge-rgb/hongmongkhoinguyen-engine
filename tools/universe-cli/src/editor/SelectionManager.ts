export class SelectionManager {
  private selectedEntities: Set<string>;
  private selectedScenes: Set<string>;
  private selectedAssets: Set<string>;

  constructor() {
    this.selectedEntities = new Set();
    this.selectedScenes = new Set();
    this.selectedAssets = new Set();
  }

  selectEntity(id: string): void {
    this.selectedEntities.add(id);
  }

  deselectEntity(id: string): void {
    this.selectedEntities.delete(id);
  }

  toggleEntity(id: string): void {
    if (this.selectedEntities.has(id)) {
      this.selectedEntities.delete(id);
    } else {
      this.selectedEntities.add(id);
    }
  }

  getSelectedEntities(): string[] {
    return Array.from(this.selectedEntities);
  }

  clearEntities(): void {
    this.selectedEntities.clear();
  }

  selectScene(id: string): void {
    this.selectedScenes.add(id);
  }

  deselectScene(id: string): void {
    this.selectedScenes.delete(id);
  }

  getSelectedScenes(): string[] {
    return Array.from(this.selectedScenes);
  }

  clearScenes(): void {
    this.selectedScenes.clear();
  }

  selectAsset(id: string): void {
    this.selectedAssets.add(id);
  }

  deselectAsset(id: string): void {
    this.selectedAssets.delete(id);
  }

  getSelectedAssets(): string[] {
    return Array.from(this.selectedAssets);
  }

  clearAssets(): void {
    this.selectedAssets.clear();
  }

  clear(): void {
    this.selectedEntities.clear();
    this.selectedScenes.clear();
    this.selectedAssets.clear();
  }

  hasSelection(): boolean {
    return this.selectedEntities.size > 0 || 
           this.selectedScenes.size > 0 || 
           this.selectedAssets.size > 0;
  }

  getSelectionCount(): number {
    return this.selectedEntities.size + 
           this.selectedScenes.size + 
           this.selectedAssets.size;
  }
}
