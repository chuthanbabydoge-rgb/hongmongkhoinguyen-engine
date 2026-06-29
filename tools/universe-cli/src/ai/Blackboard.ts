export class Blackboard {
  private data: Map<string, any>;
  private parent: Blackboard | null;

  constructor(parent: Blackboard | null = null) {
    this.data = new Map();
    this.parent = parent;
  }

  set(key: string, value: any): void {
    this.data.set(key, value);
  }

  get(key: string): any {
    if (this.data.has(key)) {
      return this.data.get(key);
    }
    if (this.parent) {
      return this.parent.get(key);
    }
    return undefined;
  }

  has(key: string): boolean {
    if (this.data.has(key)) {
      return true;
    }
    if (this.parent) {
      return this.parent.has(key);
    }
    return false;
  }

  remove(key: string): boolean {
    return this.data.delete(key);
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

  getSize(): number {
    return this.data.size;
  }

  setParent(parent: Blackboard): void {
    this.parent = parent;
  }

  getParent(): Blackboard | null {
    return this.parent;
  }

  clone(): Blackboard {
    const clone = new Blackboard(this.parent);
    clone.data = new Map(this.data);
    return clone;
  }

  merge(other: Blackboard): void {
    other.getAll().forEach((value, key) => {
      this.set(key, value);
    });
  }

  toJSON(): Record<string, any> {
    const obj: Record<string, any> = {};
    this.data.forEach((value, key) => {
      obj[key] = value;
    });
    return obj;
  }

  fromJSON(obj: Record<string, any>): void {
    Object.entries(obj).forEach(([key, value]) => {
      this.set(key, value);
    });
  }
}
