export class ECSBatch {
  private operations: (() => void)[] = [];

  add(operation: () => void): void {
    this.operations.push(operation);
  }

  execute(): void {
    for (const operation of this.operations) {
      operation();
    }
    this.operations = [];
  }

  clear(): void {
    this.operations = [];
  }

  size(): number {
    return this.operations.length;
  }
}

export class ECSBatchManager {
  private batches = new Map<string, ECSBatch>();

  createBatch(id: string): ECSBatch {
    const batch = new ECSBatch();
    this.batches.set(id, batch);
    return batch;
  }

  getBatch(id: string): ECSBatch | undefined {
    return this.batches.get(id);
  }

  executeBatch(id: string): boolean {
    const batch = this.batches.get(id);
    if (batch) {
      batch.execute();
      return true;
    }
    return false;
  }

  executeAll(): void {
    for (const batch of this.batches.values()) {
      batch.execute();
    }
  }

  removeBatch(id: string): boolean {
    return this.batches.delete(id);
  }

  clear(): void {
    this.batches.clear();
  }
}
