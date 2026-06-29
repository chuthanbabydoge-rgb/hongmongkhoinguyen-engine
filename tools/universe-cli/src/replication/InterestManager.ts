import { ReplicationEntity } from "./ReplicationEntity.js";

export class InterestManager {
  private interests = new Map<string, Set<string>>();

  addInterest(clientId: string, entityId: string): void {
    if (!this.interests.has(clientId)) {
      this.interests.set(clientId, new Set());
    }
    this.interests.get(clientId)!.add(entityId);
  }

  removeInterest(clientId: string, entityId: string): void {
    const set = this.interests.get(clientId);
    if (set) {
      set.delete(entityId);
      if (set.size === 0) {
        this.interests.delete(clientId);
      }
    }
  }

  getInterestedClients(entityId: string): string[] {
    const clients: string[] = [];
    this.interests.forEach((entities, clientId) => {
      if (entities.has(entityId)) {
        clients.push(clientId);
      }
    });
    return clients;
  }

  getInterestedEntities(clientId: string): string[] {
    const set = this.interests.get(clientId);
    return set ? Array.from(set) : [];
  }

  isInterested(clientId: string, entityId: string): boolean {
    const set = this.interests.get(clientId);
    return set ? set.has(entityId) : false;
  }

  clearClient(clientId: string): void {
    this.interests.delete(clientId);
  }

  clearEntity(entityId: string): void {
    this.interests.forEach((entities) => {
      entities.delete(entityId);
    });
  }

  clear(): void {
    this.interests.clear();
  }

  getClientCount(): number {
    return this.interests.size;
  }

  getTotalInterestCount(): number {
    let count = 0;
    this.interests.forEach((set) => {
      count += set.size;
    });
    return count;
  }
}
