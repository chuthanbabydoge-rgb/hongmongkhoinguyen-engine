export class RPCRegistry {
  private handlers = new Map<string, (...args: any[]) => any>();

  register(method: string, handler: (...args: any[]) => any): void {
    this.handlers.set(method, handler);
  }

  unregister(method: string): void {
    this.handlers.delete(method);
  }

  getHandler(method: string): ((...args: any[]) => any) | undefined {
    return this.handlers.get(method);
  }

  hasMethod(method: string): boolean {
    return this.handlers.has(method);
  }

  clear(): void {
    this.handlers.clear();
  }

  getMethodCount(): number {
    return this.handlers.size;
  }
}
