export class EngineShutdown {
  private shutdownCallbacks = new Set<() => void>();

  register(callback: () => void): void {
    this.shutdownCallbacks.add(callback);
  }

  unregister(callback: () => void): void {
    this.shutdownCallbacks.delete(callback);
  }

  shutdown(): void {
    console.log("Engine Shutdown initiated...");
    for (const callback of this.shutdownCallbacks) {
      callback();
    }
    console.log("Engine Shutdown complete.");
  }

  clear(): void {
    this.shutdownCallbacks.clear();
  }
}
