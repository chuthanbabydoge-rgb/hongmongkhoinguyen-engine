export type QueueType = "Opaque" | "Transparent" | "Overlay" | "UI" | "Custom";

export type SortMode = "FrontToBack" | "BackToFront" | "Material" | "Shader" | "Distance" | "Priority";

export interface RenderItem {
  id: string;
  queue: QueueType;
  material: string;
  shader: string;
  distance: number;
  priority: number;
  data: unknown;
}

export class RenderQueue {
  private items = new Map<QueueType, RenderItem[]>();
  private sortMode: SortMode = "FrontToBack";

  constructor() {
    this.items.set("Opaque", []);
    this.items.set("Transparent", []);
    this.items.set("Overlay", []);
    this.items.set("UI", []);
    this.items.set("Custom", []);
  }

  enqueue(item: RenderItem): void {
    const queue = this.items.get(item.queue);
    if (queue) {
      queue.push(item);
    }
  }

  dequeue(queueType: QueueType): RenderItem | undefined {
    const queue = this.items.get(queueType);
    return queue?.shift();
  }

  sort(mode: SortMode = this.sortMode): void {
    this.sortMode = mode;
    for (const queue of this.items.values()) {
      this.sortQueue(queue, mode);
    }
  }

  private sortQueue(queue: RenderItem[], mode: SortMode): void {
    switch (mode) {
      case "FrontToBack":
        queue.sort((a, b) => a.distance - b.distance);
        break;
      case "BackToFront":
        queue.sort((a, b) => b.distance - a.distance);
        break;
      case "Material":
        queue.sort((a, b) => a.material.localeCompare(b.material));
        break;
      case "Shader":
        queue.sort((a, b) => a.shader.localeCompare(b.shader));
        break;
      case "Priority":
        queue.sort((a, b) => b.priority - a.priority);
        break;
      case "Distance":
        queue.sort((a, b) => a.distance - b.distance);
        break;
    }
  }

  clear(queueType?: QueueType): void {
    if (queueType) {
      this.items.set(queueType, []);
    } else {
      for (const key of this.items.keys()) {
        this.items.set(key, []);
      }
    }
  }

  count(queueType?: QueueType): number {
    if (queueType) {
      return this.items.get(queueType)?.length ?? 0;
    }
    let total = 0;
    for (const queue of this.items.values()) {
      total += queue.length;
    }
    return total;
  }

  getQueue(queueType: QueueType): RenderItem[] {
    return this.items.get(queueType) ?? [];
  }

  getAllItems(): RenderItem[] {
    const all: RenderItem[] = [];
    for (const queue of this.items.values()) {
      all.push(...queue);
    }
    return all;
  }
}
