import { describe, it, expect, beforeEach } from "vitest";
import { NavigationMesh } from "../../src/ai/NavigationMesh.js";
import { NavigationGraph } from "../../src/ai/NavigationGraph.js";
import { NavigationAgent } from "../../src/ai/NavigationAgent.js";
import { Agent } from "../../src/ai/Agent.js";

describe("NavigationMesh", () => {
  let mesh: NavigationMesh;

  beforeEach(() => {
    mesh = new NavigationMesh("mesh-1", "Test Mesh");
  });

  it("should create navigation mesh", () => {
    expect(mesh.id).toBe("mesh-1");
    expect(mesh.name).toBe("Test Mesh");
    expect(mesh.vertices).toEqual([]);
    expect(mesh.triangles).toEqual([]);
  });

  it("should add vertex", () => {
    mesh.addVertex({ x: 0, y: 0, z: 0 });
    expect(mesh.vertices.length).toBe(1);
  });

  it("should add triangle", () => {
    mesh.addVertex({ x: 0, y: 0, z: 0 });
    mesh.addVertex({ x: 1, y: 0, z: 0 });
    mesh.addVertex({ x: 0, y: 1, z: 0 });
    mesh.addTriangle(0, 1, 2);
    expect(mesh.triangles.length).toBe(1);
  });
});

describe("NavigationGraph", () => {
  let graph: NavigationGraph;

  beforeEach(() => {
    graph = new NavigationGraph("graph-1", "Test Graph");
  });

  it("should create navigation graph", () => {
    expect(graph.id).toBe("graph-1");
    expect(graph.name).toBe("Test Graph");
    expect(graph.nodes).toEqual([]);
  });

  it("should add node", () => {
    const node = { id: "node-1", position: { x: 0, y: 0, z: 0 } } as any;
    graph.addNode(node);
    expect(graph.nodes.length).toBe(1);
  });

  it("should add edge", () => {
    const node1 = { id: "node-1", position: { x: 0, y: 0, z: 0 } } as any;
    const node2 = { id: "node-2", position: { x: 1, y: 0, z: 0 } } as any;
    graph.addNode(node1);
    graph.addNode(node2);
    const edge = { fromNode: node1, toNode: node2, weight: 1 } as any;
    graph.addEdge(edge);
    expect(graph.edges.length).toBe(1);
  });
});

describe("NavigationAgent", () => {
  let agent: Agent;
  let navAgent: NavigationAgent;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    navAgent = new NavigationAgent("nav-1", agent);
  });

  it("should create navigation agent", () => {
    expect(navAgent.id).toBe("nav-1");
    expect(navAgent.owner).toBe(agent);
  });

  it("should set navigation mesh", () => {
    const mesh = new NavigationMesh("mesh-1", "Test Mesh");
    navAgent.setNavigationMesh(mesh);
    expect(navAgent.getNavigationMesh()).toBe(mesh);
  });

  it("should set navigation graph", () => {
    const graph = new NavigationGraph("graph-1", "Test Graph");
    navAgent.setNavigationGraph(graph);
    expect(navAgent.getNavigationGraph()).toBe(graph);
  });
});
