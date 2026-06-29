import { NetworkEntity } from "./NetworkEntity.js";
import { NetworkComponent, ComponentType } from "./NetworkComponent.js";
import { Connection } from "./Connection.js";
import { Transport } from "./Transport.js";
import { UDPTransport } from "./UDPTransport.js";
import { TCPTransport } from "./TCPTransport.js";
import { WebSocketTransport } from "./WebSocketTransport.js";

export class NetworkFactory {
  static createEntity(id: string): NetworkEntity {
    return new NetworkEntity(id);
  }

  static createComponent(id: string, type: ComponentType): NetworkComponent {
    return new NetworkComponent(id, type);
  }

  static createConnection(host: string, port: number, transportType: "udp" | "tcp" | "websocket" = "udp"): Connection {
    const transport = NetworkFactory.createTransport(transportType);
    return new Connection(host, port, transport);
  }

  static createTransport(type: "udp" | "tcp" | "websocket"): Transport {
    switch (type) {
      case "udp":
        return new UDPTransport();
      case "tcp":
        return new TCPTransport();
      case "websocket":
        return new WebSocketTransport();
      default:
        return new UDPTransport();
    }
  }
}
