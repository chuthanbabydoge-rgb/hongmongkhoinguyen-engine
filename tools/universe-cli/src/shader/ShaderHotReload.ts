import { Shader } from "./Shader.js";

export interface HotReloadCallback {
  (shader: Shader): void;
}

export class ShaderHotReload {
  private watchers = new Map<string, FileSystemWatcher>();
  private callbacks = new Map<string, HotReloadCallback[]>();
  private enabled = true;

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  watch(shaderId: string, filePath: string, callback: HotReloadCallback): void {
    if (!this.callbacks.has(shaderId)) {
      this.callbacks.set(shaderId, []);
    }
    this.callbacks.get(shaderId)!.push(callback);

    const watcher = new FileSystemWatcher(filePath, () => {
      if (this.enabled) {
        this.triggerReload(shaderId);
      }
    });
    this.watchers.set(shaderId, watcher);
  }

  unwatch(shaderId: string): void {
    const watcher = this.watchers.get(shaderId);
    if (watcher) {
      watcher.dispose();
      this.watchers.delete(shaderId);
    }
    this.callbacks.delete(shaderId);
  }

  triggerReload(shaderId: string): void {
    const callbacks = this.callbacks.get(shaderId);
    if (callbacks) {
      for (const callback of callbacks) {
        callback({ id: shaderId } as Shader);
      }
    }
  }

  clear(): void {
    for (const watcher of this.watchers.values()) {
      watcher.dispose();
    }
    this.watchers.clear();
    this.callbacks.clear();
  }
}

class FileSystemWatcher {
  private interval?: NodeJS.Timeout;

  constructor(private filePath: string, private onChange: () => void) {
    this.startWatching();
  }

  private startWatching(): void {
    this.interval = setInterval(() => {
      this.checkForChanges();
    }, 1000);
  }

  private checkForChanges(): void {
    // Placeholder for file change detection
    // In a real implementation, this would use fs.watch or similar
  }

  dispose(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
