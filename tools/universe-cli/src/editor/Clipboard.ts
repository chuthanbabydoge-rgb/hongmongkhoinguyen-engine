export interface ClipboardData {
  type: string;
  data: unknown;
}

export class Clipboard {
  private data: ClipboardData | null;

  constructor() {
    this.data = null;
  }

  copy(type: string, data: unknown): void {
    this.data = { type, data };
  }

  cut(type: string, data: unknown): void {
    this.data = { type, data };
  }

  paste(): ClipboardData | null {
    return this.data;
  }

  hasData(): boolean {
    return this.data !== null;
  }

  getType(): string | null {
    return this.data ? this.data.type : null;
  }

  getData(): unknown | null {
    return this.data ? this.data.data : null;
  }

  clear(): void {
    this.data = null;
  }

  duplicate(): ClipboardData | null {
    if (!this.data) {
      return null;
    }
    return {
      type: this.data.type,
      data: JSON.parse(JSON.stringify(this.data.data))
    };
  }
}
