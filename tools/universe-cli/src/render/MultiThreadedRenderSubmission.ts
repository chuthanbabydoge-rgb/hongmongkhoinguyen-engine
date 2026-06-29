export interface RenderJob {
  id: string;
  type: "draw" | "compute" | "copy";
  priority: number;
  data: unknown;
  status: "pending" | "processing" | "completed" | "failed";
}

export class RenderJobQueue {
  private queue: RenderJob[] = [];
  private processing = false;

  enqueue(job: RenderJob): void {
    this.queue.push(job);
    this.queue.sort((a, b) => b.priority - a.priority);
  }

  dequeue(): RenderJob | undefined {
    return this.queue.shift();
  }

  peek(): RenderJob | undefined {
    return this.queue[0];
  }

  size(): number {
    return this.queue.length;
  }

  clear(): void {
    this.queue = [];
  }

  isProcessing(): boolean {
    return this.processing;
  }

  setProcessing(processing: boolean): void {
    this.processing = processing;
  }
}

export class CommandBatch {
  private commands: unknown[] = [];
  private maxSize = 100;

  add(command: unknown): boolean {
    if (this.commands.length < this.maxSize) {
      this.commands.push(command);
      return true;
    }
    return false;
  }

  getCommands(): unknown[] {
    return this.commands;
  }

  size(): number {
    return this.commands.length;
  }

  clear(): void {
    this.commands = [];
  }

  isFull(): boolean {
    return this.commands.length >= this.maxSize;
  }
}

export class MultiThreadedRenderSubmission {
  private jobQueue = new RenderJobQueue();
  private batches = new Map<string, CommandBatch>();
  private workerCount = 4;
  private activeWorkers = 0;

  submit(job: RenderJob): void {
    this.jobQueue.enqueue(job);
    this.processQueue();
  }

  private processQueue(): void {
    if (this.jobQueue.isProcessing() || this.activeWorkers >= this.workerCount) {
      return;
    }

    this.jobQueue.setProcessing(true);

    while (this.jobQueue.size() > 0 && this.activeWorkers < this.workerCount) {
      const job = this.jobQueue.dequeue();
      if (job) {
        this.activeWorkers++;
        this.processJob(job);
      }
    }

    this.jobQueue.setProcessing(false);
  }

  private async processJob(job: RenderJob): Promise<void> {
    job.status = "processing";

    try {
      // Simulate async processing
      await new Promise((resolve) => setTimeout(resolve, 10));
      
      job.status = "completed";
      this.activeWorkers--;
      this.processQueue();
    } catch (error) {
      job.status = "failed";
      this.activeWorkers--;
      this.processQueue();
    }
  }

  createBatch(batchId: string): CommandBatch {
    const batch = new CommandBatch();
    this.batches.set(batchId, batch);
    return batch;
  }

  getBatch(batchId: string): CommandBatch | undefined {
    return this.batches.get(batchId);
  }

  removeBatch(batchId: string): boolean {
    return this.batches.delete(batchId);
  }

  setWorkerCount(count: number): void {
    this.workerCount = Math.max(1, count);
  }

  getWorkerCount(): number {
    return this.workerCount;
  }

  getActiveWorkers(): number {
    return this.activeWorkers;
  }

  getQueueSize(): number {
    return this.jobQueue.size();
  }

  clear(): void {
    this.jobQueue.clear();
    this.batches.clear();
    this.activeWorkers = 0;
  }
}
