export class RelevancySystem {
  private radius = 1000;
  private positions = new Map<string, { x: number; y: number; z: number }>();

  setRadius(radius: number): void {
    this.radius = radius;
  }

  getRadius(): number {
    return this.radius;
  }

  setPosition(entityId: string, x: number, y: number, z: number): void {
    this.positions.set(entityId, { x, y, z });
  }

  getPosition(entityId: string): { x: number; y: number; z: number } | undefined {
    return this.positions.get(entityId);
  }

  removePosition(entityId: string): void {
    this.positions.delete(entityId);
  }

  isRelevant(observerId: string, targetId: string): boolean {
    const observer = this.positions.get(observerId);
    const target = this.positions.get(targetId);
    
    if (!observer || !target) {
      return false;
    }
    
    const dx = observer.x - target.x;
    const dy = observer.y - target.y;
    const dz = observer.z - target.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    
    return distance <= this.radius;
  }

  getRelevantEntities(observerId: string): string[] {
    const observer = this.positions.get(observerId);
    if (!observer) {
      return [];
    }
    
    const relevant: string[] = [];
    this.positions.forEach((position, entityId) => {
      if (entityId === observerId) {
        return;
      }
      
      const dx = observer.x - position.x;
      const dy = observer.y - position.y;
      const dz = observer.z - position.z;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
      
      if (distance <= this.radius) {
        relevant.push(entityId);
      }
    });
    
    return relevant;
  }

  clear(): void {
    this.positions.clear();
  }

  getCount(): number {
    return this.positions.size;
  }
}
