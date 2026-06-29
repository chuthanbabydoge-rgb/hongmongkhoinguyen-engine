export interface RPCCall {
  id: string;
  name: string;
  args: unknown[];
  reliable: boolean;
  timestamp: number;
}

export interface RPCDefinition {
  name: string;
  handler: (...args: unknown[]) => unknown;
  reliable?: boolean;
}
