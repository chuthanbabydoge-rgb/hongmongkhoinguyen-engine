export interface Socket {
  id: string;
  remoteAddress: string;
  remotePort: number;
  localAddress: string;
  localPort: number;
  connected: boolean;
  
  connect(host: string, port: number): Promise<void>;
  disconnect(): Promise<void>;
  send(data: Buffer): Promise<void>;
  receive(): Promise<Buffer>;
  close(): void;
}
