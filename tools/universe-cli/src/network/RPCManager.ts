import { EventEmitter } from "events";
import { RPCCall, RPCDefinition } from "./RPC.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class RPCManager extends EventEmitter {
  private clientRPCs = new Map<string, RPCDefinition>();
  private serverRPCs = new Map<string, RPCDefinition>();
  private logger: NetworkLogger;

  constructor() {
    super();
    this.logger = new NetworkLogger();
  }

  registerClientRPC(definition: RPCDefinition): void {
    this.clientRPCs.set(definition.name, definition);
    this.logger.debug(`Registered client RPC: ${definition.name}`);
  }

  registerServerRPC(definition: RPCDefinition): void {
    this.serverRPCs.set(definition.name, definition);
    this.logger.debug(`Registered server RPC: ${definition.name}`);
  }

  unregisterClientRPC(name: string): void {
    this.clientRPCs.delete(name);
    this.logger.debug(`Unregistered client RPC: ${name}`);
  }

  unregisterServerRPC(name: string): void {
    this.serverRPCs.delete(name);
    this.logger.debug(`Unregistered server RPC: ${name}`);
  }

  callClient(name: string, ...args: unknown[]): void {
    const rpc = this.clientRPCs.get(name);
    if (!rpc) {
      this.logger.warn(`Client RPC not found: ${name}`);
      return;
    }

    const call: RPCCall = {
      id: this.generateId(),
      name,
      args,
      reliable: rpc.reliable ?? true,
      timestamp: Date.now()
    };

    try {
      rpc.handler(...args);
      this.emit("rpcCalled", call);
    } catch (error) {
      this.logger.error(`Client RPC error: ${name}`, error);
      this.emit("rpcError", call, error);
    }
  }

  callServer(name: string, ...args: unknown[]): void {
    const rpc = this.serverRPCs.get(name);
    if (!rpc) {
      this.logger.warn(`Server RPC not found: ${name}`);
      return;
    }

    const call: RPCCall = {
      id: this.generateId(),
      name,
      args,
      reliable: rpc.reliable ?? true,
      timestamp: Date.now()
    };

    try {
      rpc.handler(...args);
      this.emit("rpcCalled", call);
    } catch (error) {
      this.logger.error(`Server RPC error: ${name}`, error);
      this.emit("rpcError", call, error);
    }
  }

  broadcast(name: string, ...args: unknown[]): void {
    const rpc = this.serverRPCs.get(name);
    if (!rpc) {
      this.logger.warn(`Server RPC not found: ${name}`);
      return;
    }

    const call: RPCCall = {
      id: this.generateId(),
      name,
      args,
      reliable: rpc.reliable ?? true,
      timestamp: Date.now()
    };

    this.emit("rpcBroadcast", call);
  }

  private generateId(): string {
    return `rpc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
