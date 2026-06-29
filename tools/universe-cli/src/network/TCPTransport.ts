import { Transport } from "./Transport.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class TCPTransport extends Transport {
  private socket: any = null;
  private logger: NetworkLogger;

  constructor() {
    super();
    this.logger = new NetworkLogger();
  }

  async connect(host: string, port: number): Promise<void> {
    this.logger.info(`TCP connecting to ${host}:${port}`);
    this.connected = true;
    this.emit("connected");
  }

  async disconnect(): Promise<void> {
    this.logger.info("TCP disconnecting");
    this.connected = false;
    this.emit("close");
  }

  async listen(port: number): Promise<void> {
    this.logger.info(`TCP listening on port ${port}`);
    this.listening = true;
  }

  send(data: unknown, reliable = true): void {
    this.logger.debug("TCP sending data", data);
  }

  tick(deltaTime: number): void {
    // TCP tick implementation
  }
}
