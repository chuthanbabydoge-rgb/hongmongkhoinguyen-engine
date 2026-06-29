import { RPCRegistry } from "./RPCRegistry.js";
import { RPCSerializer } from "./RPCSerializer.js";

export class RPCCall {
  id: string;
  method: string;
  args: any[];
  targetId?: string;
  timestamp: number;

  constructor(id: string, method: string, args: any[], targetId?: string) {
    this.id = id;
    this.method = method;
    this.args = args;
    this.targetId = targetId;
    this.timestamp = Date.now();
  }
}

export class RPCManager {
  private registry: RPCRegistry;
  private serializer: RPCSerializer;

  constructor() {
    this.registry = new RPCRegistry();
    this.serializer = new RPCSerializer();
  }

  registerRPC(method: string, handler: (...args: any[]) => any): void {
    this.registry.register(method, handler);
  }

  unregisterRPC(method: string): void {
    this.registry.unregister(method);
  }

  async callRPC(method: string, args: any[], targetId?: string): Promise<any> {
    const call = new RPCCall(this.generateId(), method, args, targetId);
    const serialized = this.serializer.serialize(call);
    const handler = this.registry.getHandler(method);
    if (!handler) {
      throw new Error(`RPC method ${method} not found`);
    }
    return await handler(...args);
  }

  private generateId(): string {
    return `rpc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  getRegistry(): RPCRegistry {
    return this.registry;
  }

  getSerializer(): RPCSerializer {
    return this.serializer;
  }
}
