export class Command {
  id: string;
  type: string;
  data: any;
  timestamp: number;

  constructor(id: string, type: string, data: any) {
    this.id = id;
    this.type = type;
    this.data = data;
    this.timestamp = Date.now();
  }
}

export class CommandBuffer {
  private buffer: Command[] = [];
  private maxSize: number;

  constructor(maxSize: number = 1000) {
    this.maxSize = maxSize;
  }

  addCommand(command: Command): void {
    if (this.buffer.length >= this.maxSize) {
      this.buffer.shift();
    }
    this.buffer.push(command);
  }

  getCommand(index: number): Command | undefined {
    return this.buffer[index];
  }

  getLatestCommand(): Command | undefined {
    return this.buffer[this.buffer.length - 1];
  }

  getCommandsByType(type: string): Command[] {
    return this.buffer.filter((cmd) => cmd.type === type);
  }

  removeCommand(id: string): boolean {
    const index = this.buffer.findIndex((cmd) => cmd.id === id);
    if (index !== -1) {
      this.buffer.splice(index, 1);
      return true;
    }
    return false;
  }

  clear(): void {
    this.buffer = [];
  }

  getCommandCount(): number {
    return this.buffer.length;
  }

  setMaxSize(size: number): void {
    this.maxSize = size;
  }

  getMaxSize(): number {
    return this.maxSize;
  }
}
