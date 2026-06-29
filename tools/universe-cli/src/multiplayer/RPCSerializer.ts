import { RPCCall } from "./RPCManager.js";

export class RPCSerializer {
  serialize(call: RPCCall): string {
    return JSON.stringify({
      id: call.id,
      method: call.method,
      args: call.args,
      targetId: call.targetId,
      timestamp: call.timestamp
    });
  }

  deserialize(data: string): RPCCall {
    const parsed = JSON.parse(data);
    return new RPCCall(parsed.id, parsed.method, parsed.args, parsed.targetId);
  }

  serializeArgs(args: any[]): string {
    return JSON.stringify(args);
  }

  deserializeArgs(data: string): any[] {
    return JSON.parse(data);
  }
}
