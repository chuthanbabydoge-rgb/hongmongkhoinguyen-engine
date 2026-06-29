import { describe, it, expect, beforeEach } from "vitest";
import { AStar } from "../../src/ai/AStar.js";
import { Dijkstra } from "../../src/ai/Dijkstra.js";
import { NavigationGraph } from "../../src/ai/NavigationGraph.js";

describe("AStar", () => {
  let graph: NavigationGraph;
  let astar: AStar;

  beforeEach(() => {
    graph = new NavigationGraph("graph-1", "Test Graph");
    const nodeA = { id: "A", position: { x: 0, y: 0, z: 0 } } as any;
    const nodeB = { id: "B", position: { x: 1, y: 0, z: 0 } } as any;
    const nodeC = { id: "C", position: { x: 2, y: 0, z: 0 } } as any;
    graph.addNode(nodeA);
    graph.addNode(nodeB);
    graph.addNode(nodeC);
    const edge1 = { fromNode: nodeA, toNode: nodeB, weight: 1 } as any;
    const edge2 = { fromNode: nodeB, toNode: nodeC, weight: 1 } as any;
    graph.addEdge(edge1);
    graph.addEdge(edge2);
    astar = new AStar(graph, 1);
  });

  it("should create AStar pathfinder", () => {
    expect(astar.graph).toBe(graph);
    expect(astar.heuristicWeight).toBe(1);
  });

  it("should find path", () => {
    const path = astar.findPath({ x: 0, y: 0, z: 0 }, { x: 2, y: 0, z: 0 });
    expect(path).toBeDefined();
    expect(path.length).toBeGreaterThan(0);
  });

  it("should return empty path for invalid start", () => {
    const path = astar.findPath({ x: 999, y: 999, z: 999 }, { x: 2, y: 0, z: 0 });
    expect(path).toEqual([]);
  });
});

describe("Dijkstra", () => {
  let graph: NavigationGraph;
  let dijkstra: Dijkstra;

  beforeEach(() => {
    graph = new NavigationGraph("graph-1", "Test Graph");
    const nodeA = { id: "A", position: { x: 0, y: 0, z: 0 } } as any;
    const nodeB = { id: "B", position: { x: 1, y: 0, z: 0 } } as any;
    const nodeC = { id: "C", position: { x: 2, y: 0, z: 0 } } as any;
    graph.addNode(nodeA);
    graph.addNode(nodeB);
    graph.addNode(nodeC);
    const edge1 = { fromNode: nodeA, toNode: nodeB, weight: 1 } as any;
    const edge2 = { fromNode: nodeB, toNode: nodeC, weight: 1 } as any;
    graph.addEdge(edge1);
    graph.addEdge(edge2);
    dijkstra = new Dijkstra(graph);
  });

  it("should create Dijkstra pathfinder", () => {
    expect(dijkstra.graph).toBe(graph);
  });

  it("should find path", () => {
    const path = dijkstra.findPath({ x: 0, y: 0, z: 0 }, { x: 2, y: 0, z: 0 });
    expect(path).toBeDefined();
    expect(path.length).toBeGreaterThan(0);
  });

  it("should return empty path for invalid start", () => {
    const path = dijkstra.findPath({ x: 999, y: 999, z: 999 }, { x: 2, y: 0, z: 0 });
    expect(path).toEqual([]);
  });
});
