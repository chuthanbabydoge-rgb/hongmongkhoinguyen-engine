import { EventEmitter } from "events";

export abstract class Transport extends EventEmitter {
  protected connected = false;
  protected listening = false;

  abstract connect(host: string, port: number): Promise<void>;
  abstract disconnect(): Promise<void>;
  abstract listen(port: number): Promise<void>;
  abstract send(data: unknown, reliable?: boolean): void;
  abstract tick(deltaTime: number): void;

  isConnected(): boolean {
    return this.connected;
  }

  isListening(): boolean {
    return this.listening;
  }
}
