export class GOAPWorldState {
  data: Map<string, any>;

  constructor() {
    this.data = new Map();
  }

  set(key: string, value: any): void {
    this.data.set(key, value);
  }

  get(key: string): any {
    return this.data.get(key);
  }

  has(key: string): boolean {
    return this.data.has(key);
  }

  remove(key: string): void {
    this.data.delete(key);
  }

  clear(): void {
    this.data.clear();
  }

  getAll(): Map<string, any> {
    return new Map(this.data);
  }

  getKeys(): string[] {
    return Array.from(this.data.keys());
  }

  clone(): GOAPWorldState {
    const clone = new GOAPWorldState();
    clone.data = new Map(this.data);
    return clone;
  }

  equals(other: GOAPWorldState): boolean {
    if (this.data.size !== other.data.size) {
      return false;
    }

    for (const [key, value] of this.data) {
      const otherValue = other.get(key);
      if (otherValue !== value) {
        return false;
      }
    }

    return true;
  }
}
