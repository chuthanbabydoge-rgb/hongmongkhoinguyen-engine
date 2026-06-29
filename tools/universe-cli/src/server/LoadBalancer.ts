import { ServerNode } from "./ServerNode.js";

export enum LoadBalanceStrategy {
  RoundRobin = "round-robin",
  LeastConnections = "least-connections",
  LeastLoad = "least-load",
  Random = "random"
}

export class LoadBalancer {
  private nodes: ServerNode[] = [];
  private strategy: LoadBalanceStrategy;
  private currentIndex = 0;

  constructor(strategy: LoadBalanceStrategy = LoadBalanceStrategy.RoundRobin) {
    this.strategy = strategy;
  }

  setStrategy(strategy: LoadBalanceStrategy): void {
    this.strategy = strategy;
  }

  getStrategy(): LoadBalanceStrategy {
    return this.strategy;
  }

  addNode(node: ServerNode): void {
    this.nodes.push(node);
  }

  removeNode(nodeId: string): void {
    this.nodes = this.nodes.filter((n) => n.id !== nodeId);
  }

  getNextNode(): ServerNode | undefined {
 switch (this.strategy) {
      case LoadBalanceStrategy.RoundRobin:
        return this.getNextRoundRobin();
      case LoadBalanceStrategy.LeastConnections:
        return this.getNextLeastConnections();
      case LoadBalanceStrategy.LeastLoad:
        return this.getNextLeastLoad();
      case LoadBalanceStrategy.Random:
        return this.getNextRandom();
      default:
        return this.getNextRoundRobin();
    }
  }

  private getNextRoundRobin(): ServerNode | undefined {
    const availableNodes = this.nodes.filter((n) => n.isAvailable());
    if (availableNodes.length === 0) {
      return undefined;
    }
    const node = availableNodes[this.currentIndex % availableNodes.length];
    this.currentIndex++;
    return node;
  }

  private getNextLeastConnections(): ServerNode | undefined {
    const availableNodes = this.nodes.filter((n) => n.isAvailable());
    if (availableNodes.length === 0) {
      return undefined;
    }
    return availableNodes.reduce((min, node) =>
      node.server.getPlayerCount() < min.server.getPlayerCount() ? node : min
    );
  }

  private getNextLeastLoad(): ServerNode | undefined {
    const availableNodes = this.nodes.filter((n) => n.isAvailable());
    if (availableNodes.length === 0) {
      return undefined;
    }
    return availableNodes.reduce((min, node) =>
      node.load < min.load ? node : min
    );
  }

  private getNextRandom(): ServerNode | undefined {
    const availableNodes = this.nodes.filter((n) => n.isAvailable());
    if (availableNodes.length === 0) {
      return undefined;
    }
    const index = Math.floor(Math.random() * availableNodes.length);
    return availableNodes[index];
  }

  getNodeCount(): number {
    return this.nodes.length;
  }

  clear(): void {
    this.nodes = [];
    this.currentIndex = 0;
  }

  clone(): LoadBalancer {
    const balancer = new LoadBalancer(this.strategy);
    this.nodes.forEach((node) => {
      balancer.addNode(node.clone());
    });
    return balancer;
  }
}
