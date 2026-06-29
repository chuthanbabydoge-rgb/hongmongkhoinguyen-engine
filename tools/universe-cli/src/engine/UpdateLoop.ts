export class UpdateLoop {
  private callbacks = new Map<string, () => void>();
  private deltaTime = 0;

  register(name: string, callback: () => void): void {
    this.callbacks.set(name, callback);
  }

  unregister(name: string): void {
    this.callbacks.delete(name);
  }

  update(deltaTime: number): void {
    this.deltaTime = deltaTime;
    for (const callback of this.callbacks.values()) {
      callback();
    }
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  clear(): void {
    this.callbacks.clear();
  }
}
