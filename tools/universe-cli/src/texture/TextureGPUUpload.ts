export interface GPUUploadOptions {
  async: boolean;
  stagingBuffer: boolean;
  priority: "low" | "normal" | "high";
}

export class TextureGPUUploader {
  private uploadQueue: UploadTask[] = [];
  private activeUploads = new Map<string, UploadTask>();

  upload(
    textureId: string,
    data: ArrayBuffer,
    options: GPUUploadOptions = { async: true, stagingBuffer: true, priority: "normal" }
  ): Promise<void> {
    const task: UploadTask = {
      textureId,
      data,
      options,
      status: "pending",
      progress: 0
    };

    if (options.async) {
      this.uploadQueue.push(task);
      this.processQueue();
      return new Promise((resolve, reject) => {
        task.resolve = resolve;
        task.reject = reject;
      });
    } else {
      return this.uploadSync(task);
    }
  }

  private async processQueue(): Promise<void> {
    const sortedQueue = this.uploadQueue.sort((a, b) => {
      const priorityOrder = { high: 0, normal: 1, low: 2 };
      return priorityOrder[a.options.priority] - priorityOrder[b.options.priority];
    });

    for (const task of sortedQueue) {
      if (task.status === "pending") {
        await this.uploadAsync(task);
      }
    }
  }

  private async uploadAsync(task: UploadTask): Promise<void> {
    task.status = "uploading";
    this.activeUploads.set(task.textureId, task);

    try {
      // Simulate async upload
      await new Promise((resolve) => setTimeout(resolve, 10));
      task.progress = 100;
      task.status = "completed";
      this.activeUploads.delete(task.textureId);
      if (task.resolve) task.resolve();
    } catch (error) {
      task.status = "failed";
      this.activeUploads.delete(task.textureId);
      if (task.reject) task.reject(error instanceof Error ? error : new Error(String(error)));
    }
  }

  private uploadSync(task: UploadTask): Promise<void> {
    task.status = "uploading";
    task.progress = 100;
    task.status = "completed";
    return Promise.resolve();
  }

  getUploadStatus(textureId: string): UploadTask | undefined {
    return this.activeUploads.get(textureId);
  }

  cancelUpload(textureId: string): boolean {
    const task = this.activeUploads.get(textureId);
    if (task && task.status === "uploading") {
      task.status = "cancelled";
      this.activeUploads.delete(textureId);
      return true;
    }
    return false;
  }
}

interface UploadTask {
  textureId: string;
  data: ArrayBuffer;
  options: GPUUploadOptions;
  status: "pending" | "uploading" | "completed" | "failed" | "cancelled";
  progress: number;
  resolve?: () => void;
  reject?: (error: Error) => void;
}
