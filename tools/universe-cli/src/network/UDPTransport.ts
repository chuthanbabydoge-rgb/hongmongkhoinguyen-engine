import { Transport } from "./Transport.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class UDPTransport extends Transport {
  private socket: any = null;
  private logger: NetworkLogger;

  constructor() {
    super();
    this.logger = new NetworkLogger();
  }

  async connect(host: string, port: number): Promise<void> {
    this.logger.info(`UDP connecting to ${host}:${port}`);
    this.connected = true;
    this.emit("connected");
  }

  async disconnect(): Promise<void> {
    this.logger.info("UDP disconnecting");
    this.connected = false;
    this.emit("close");
  }

  async listen(port: number): Promise<void> {
    this.logger.info(`UDP listening on port ${port}`);
    this.listening = true;
  }

  send(data: unknown, reliable = false): void {
    this.logger.debug("UDP sending data", data);
  }

  tick(deltaTime: number): void {
    // UDP tick implementation
  }
}
