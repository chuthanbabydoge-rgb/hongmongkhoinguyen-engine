export class VisibilityManager {
  private visibility = new Map<string, Set<string>>();

  setVisible(clientId: string, entityId: string, visible: boolean): void {
    if (!this.visibility.has(clientId)) {
      this.visibility.set(clientId, new Set());
    }
    const set = this.visibility.get(clientId)!;
    if (visible) {
      set.add(entityId);
    } else {
      set.delete(entityId);
    }
  }

  isVisible(clientId: string, entityId: string): boolean {
    const set = this.visibility.get(clientId);
    return set ? set.has(entityId) : false;
  }

  getVisibleEntities(clientId: string): string[] {
    const set = this.visibility.get(clientId);
    return set ? Array.from(set) : [];
  }

  getVisibleClients(entityId: string): string[] {
    const clients: string[] = [];
    this.visibility.forEach((entities, clientId) => {
      if (entities.has(entityId)) {
        clients.push(clientId);
      }
    });
    return clients;
  }

  clearClient(clientId: string): void {
    this.visibility.delete(clientId);
  }

  clearEntity(entityId: string): void {
    this.visibility.forEach((entities) => {
      entities.delete(entityId);
    });
  }

  clear(): void {
    this.visibility.clear();
  }

  getClientCount(): number {
    return this.visibility.size;
  }

  getTotalVisibilityCount(): number {
    let count = 0;
    this.visibility.forEach((set) => {
      count += set.size;
    });
    return count;
  }
}
