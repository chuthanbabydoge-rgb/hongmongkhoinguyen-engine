import { RenderQueue, QueueType, SortMode } from "../RenderQueue.js";

describe("RenderQueue", () => {
  test("should enqueue item", () => {
    const queue = new RenderQueue();
    const item = {
      id: "item1",
      queue: "Opaque" as QueueType,
      material: "mat1",
      shader: "shader1",
      distance: 10,
      priority: 1,
      data: null
    };
    queue.enqueue(item);
    expect(queue.count("Opaque")).toBe(1);
  });

  test("should dequeue item", () => {
    const queue = new RenderQueue();
    const item = {
      id: "item1",
      queue: "Opaque" as QueueType,
      material: "mat1",
      shader: "shader1",
      distance: 10,
      priority: 1,
      data: null
    };
    queue.enqueue(item);
    const dequeued = queue.dequeue("Opaque");
    expect(dequeued).toBe(item);
  });

  test("should sort queue", () => {
    const queue = new RenderQueue();
    queue.enqueue({
      id: "item1",
      queue: "Opaque" as QueueType,
      material: "mat1",
      shader: "shader1",
      distance: 20,
      priority: 1,
      data: null
    });
    queue.enqueue({
      id: "item2",
      queue: "Opaque" as QueueType,
      material: "mat2",
      shader: "shader2",
      distance: 10,
      priority: 1,
      data: null
    });
    queue.sort("FrontToBack");
    const items = queue.getQueue("Opaque");
    expect(items[0].distance).toBeLessThan(items[1].distance);
  });

  test("should clear queue", () => {
    const queue = new RenderQueue();
    queue.enqueue({
      id: "item1",
      queue: "Opaque" as QueueType,
      material: "mat1",
      shader: "shader1",
      distance: 10,
      priority: 1,
      data: null
    });
    queue.clear("Opaque");
    expect(queue.count("Opaque")).toBe(0);
  });

  test("should count all items", () => {
    const queue = new RenderQueue();
    queue.enqueue({
      id: "item1",
      queue: "Opaque" as QueueType,
      material: "mat1",
      shader: "shader1",
      distance: 10,
      priority: 1,
      data: null
    });
    queue.enqueue({
      id: "item2",
      queue: "Transparent" as QueueType,
      material: "mat2",
      shader: "shader2",
      distance: 10,
      priority: 1,
      data: null
    });
    expect(queue.count()).toBe(2);
  });
});
