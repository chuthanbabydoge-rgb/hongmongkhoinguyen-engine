import fs from "node:fs";
import path from "node:path";

export class AssetWatcher {
  private watchers = new Map<string, fs.FSWatcher>();
  private callbacks = new Map<string, (event: string, filename: string) => void>();

  watch(filePath: string, callback: (event: string, filename: string | null) => void): void {
    if (this.watchers.has(filePath)) {
      return;
    }

    const watcher = fs.watch(filePath, (event, filename) => {
      callback(event, filename);
    });

    this.watchers.set(filePath, watcher);
    this.callbacks.set(filePath, callback);
  }

  unwatch(filePath: string): void {
    const watcher = this.watchers.get(filePath);
    if (watcher) {
      watcher.close();
      this.watchers.delete(filePath);
      this.callbacks.delete(filePath);
    }
  }

  unwatchAll(): void {
    for (const [filePath, watcher] of this.watchers.entries()) {
      watcher.close();
    }
    this.watchers.clear();
    this.callbacks.clear();
  }

  isWatching(filePath: string): boolean {
    return this.watchers.has(filePath);
  }
}
