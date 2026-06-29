export class OwnershipManager {
  private owners = new Map<string, string>();

  setOwner(entityId: string, clientId: string): void {
    this.owners.set(entityId, clientId);
  }

  getOwner(entityId: string): string | undefined {
    return this.owners.get(entityId);
  }

  removeOwner(entityId: string): void {
    this.owners.delete(entityId);
  }

  isOwner(entityId: string, clientId: string): boolean {
    return this.owners.get(entityId) === clientId;
  }

  transferOwnership(entityId: string, fromClientId: string, toClientId: string): boolean {
    if (this.owners.get(entityId) !== fromClientId) {
      return false;
    }
    this.owners.set(entityId, toClientId);
    return true;
  }

  clear(): void {
    this.owners.clear();
  }

  getOwnershipCount(): number {
    return this.owners.size;
  }

  getEntitiesOwnedBy(clientId: string): string[] {
    const entities: string[] = [];
    this.owners.forEach((owner, entityId) => {
      if (owner === clientId) {
        entities.push(entityId);
      }
    });
    return entities;
  }
}
