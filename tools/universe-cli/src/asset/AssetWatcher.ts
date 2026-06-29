import fs from "node:fs";
import path from "node:path";

export class AssetWatcher {
  private watchers = new Map<string, fs.FSWatcher>();
  private callbacks = new Map<string, () => void>();

  watch(filePath: string, callback: () => void): void {
    if (this.watchers.has(filePath)) {
      return;
    }

    const watcher = fs.watch(filePath, (eventType) => {
      if (eventType === "change") {
        callback();
      }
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
    for (const [filePath] of this.watchers) {
      this.unwatch(filePath);
    }
  }
}
