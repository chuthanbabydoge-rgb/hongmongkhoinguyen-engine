export class RuntimeEvent {
  private readonly listeners = new Set<(payload?: unknown) => void>();

  on(listener: (payload?: unknown) => void): void {
    this.listeners.add(listener);
  }

  off(listener: (payload?: unknown) => void): void {
    this.listeners.delete(listener);
  }

  emit(payload?: unknown): void {
    for (const listener of Array.from(this.listeners)) {
      listener(payload);
    }
  }

  once(listener: (payload?: unknown) => void): void {
    const wrapped = (payload?: unknown) => {
      this.off(wrapped);
      listener(payload);
    };
    this.on(wrapped);
  }
}
