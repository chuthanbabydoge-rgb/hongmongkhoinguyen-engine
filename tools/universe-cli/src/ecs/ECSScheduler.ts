export class ECSScheduler {
  private systems: unknown[] = [];
  private deltaTime = 0;

  addSystem(system: unknown): void {
    this.systems.push(system);
  }

  removeSystem(systemId: string): void {
    this.systems = this.systems.filter((s: any) => s.id !== systemId);
  }

  update(deltaTime: number): void {
    this.deltaTime = deltaTime;
    for (const system of this.systems) {
      if ((system as any).enabled) {
        (system as any).update(deltaTime);
      }
    }
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  clear(): void {
    this.systems = [];
  }
}
