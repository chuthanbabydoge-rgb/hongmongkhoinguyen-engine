export class ECSWorker {
  private id: string;
  private active = false;

  constructor(id: string) {
    this.id = id;
  }

  getId(): string {
    return this.id;
  }

  isActive(): boolean {
    return this.active;
  }

  start(): void {
    this.active = true;
  }

  stop(): void {
    this.active = false;
  }

  execute(task: () => void): void {
    if (this.active) {
      task();
    }
  }
}

export class ECSWorkerManager {
  private workers = new Map<string, ECSWorker>();

  createWorker(id: string): ECSWorker {
    const worker = new ECSWorker(id);
    this.workers.set(id, worker);
    return worker;
  }

  getWorker(id: string): ECSWorker | undefined {
    return this.workers.get(id);
  }

  startWorker(id: string): boolean {
    const worker = this.workers.get(id);
    if (worker) {
      worker.start();
      return true;
    }
    return false;
  }

  stopWorker(id: string): boolean {
    const worker = this.workers.get(id);
    if (worker) {
      worker.stop();
      return true;
    }
    return false;
  }

  startAll(): void {
    for (const worker of this.workers.values()) {
      worker.start();
    }
  }

  stopAll(): void {
    for (const worker of this.workers.values()) {
      worker.stop();
    }
  }

  clear(): void {
    this.workers.clear();
  }
}
