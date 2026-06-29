import { RenderGraph, NodeType, EdgeType } from "../RenderGraph.js";

describe("RenderGraph", () => {
  test("should create node", () => {
    const graph = new RenderGraph();
    const node = graph.createNode("node1", "Pass", null);
    expect(node.id).toBe("node1");
    expect(node.type).toBe("Pass");
  });

  test("should connect nodes", () => {
    const graph = new RenderGraph();
    graph.createNode("node1", "Pass", null);
    graph.createNode("node2", "Texture", null);
    graph.connect("node1", "node2", "Read");
    const edges = graph.getEdges();
    expect(edges.length).toBe(1);
  });

  test("should disconnect nodes", () => {
    const graph = new RenderGraph();
    graph.createNode("node1", "Pass", null);
    graph.createNode("node2", "Texture", null);
    graph.connect("node1", "node2", "Read");
    const disconnected = graph.disconnect("node1", "node2");
    expect(disconnected).toBe(true);
  });

  test("should compile graph", () => {
    const graph = new RenderGraph();
    graph.createNode("node1", "Pass", null);
    graph.createNode("node2", "Texture", null);
    graph.connect("node1", "node2", "Read");
    const compiled = graph.compile();
    expect(compiled).toBe(true);
  });

  test("should detect cycles", () => {
    const graph = new RenderGraph();
    graph.createNode("node1", "Pass", null);
    graph.createNode("node2", "Pass", null);
    graph.connect("node1", "node2", "Read");
    graph.connect("node2", "node1", "Write");
    const hasCycles = graph.hasCycles();
    expect(hasCycles).toBe(true);
  });

  test("should validate graph", () => {
    const graph = new RenderGraph();
    graph.createNode("node1", "Pass", null);
    const valid = graph.validate();
    expect(valid).toBe(true);
  });

  test("should clear graph", () => {
    const graph = new RenderGraph();
    graph.createNode("node1", "Pass", null);
    graph.clear();
    expect(graph.getNodes().length).toBe(0);
  });
});
