import { describe, it, expect, beforeEach } from "vitest";
import { ClusterManager } from "../../src/server/ClusterManager.js";
import { ServerNode } from "../../src/server/ServerNode.js";
import { Server, ServerType, ServerStatus } from "../../src/server/Server.js";

describe("ClusterManager", () => {
  let manager: ClusterManager;

  beforeEach(() => {
    manager = new ClusterManager(true);
  });

  it("should add node", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    const node = new ServerNode("node-1", server, "us-east");
    manager.addNode(node);
    expect(manager.getNodeCount()).toBe(1);
  });

  it("should remove node", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    const node = new ServerNode("node-1", server, "us-east");
    manager.addNode(node);
    manager.removeNode("node-1");
    expect(manager.getNodeCount()).toBe(0);
  });

  it("should get node by id", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    const node = new ServerNode("node-1", server, "us-east");
    manager.addNode(node);
    const found = manager.getNode("node-1");
    expect(found).toBe(node);
  });

  it("should get nodes by region", () => {
    const server1 = new Server("server-1", ServerType.World, "localhost", 8080);
    const server2 = new Server("server-2", ServerType.World, "localhost", 8081);
    const node1 = new ServerNode("node-1", server1, "us-east");
    const node2 = new ServerNode("node-2", server2, "us-west");
    manager.addNode(node1);
    manager.addNode(node2);
    const eastNodes = manager.getNodesByRegion("us-east");
    expect(eastNodes.length).toBe(1);
  });

  it("should get least loaded node", () => {
    const server1 = new Server("server-1", ServerType.World, "localhost", 8080);
    const server2 = new Server("server-2", ServerType.World, "localhost", 8081);
    const node1 = new ServerNode("node-1", server1, "us-east", 80);
    const node2 = new ServerNode("node-2", server2, "us-east", 20);
    manager.addNode(node1);
    manager.addNode(node2);
    const leastLoaded = manager.getLeastLoadedNode();
    expect(leastLoaded).toBe(node2);
  });

  it("should clear all nodes", () => {
    const server = new Server("server-1", ServerType.World, "localhost", 8080);
    const node = new ServerNode("node-1", server, "us-east");
    manager.addNode(node);
    manager.clear();
    expect(manager.getNodeCount()).toBe(0);
  });
});
