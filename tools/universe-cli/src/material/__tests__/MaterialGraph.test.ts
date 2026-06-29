import { MaterialGraph } from "../MaterialGraph.js";

describe("MaterialGraph", () => {
  test("should create node", () => {
    const graph = new MaterialGraph();
    graph.addNode({
      id: "node1",
      type: "input",
      name: "Test Node",
      inputs: [],
      outputs: []
    });
    const node = graph.getNode("node1");
    expect(node).toBeDefined();
    expect(node?.id).toBe("node1");
  });

  test("should connect nodes", () => {
    const graph = new MaterialGraph();
    graph.addNode({ id: "node1", type: "input", name: "Node 1", inputs: [], outputs: ["out1"] });
    graph.addNode({ id: "node2", type: "output", name: "Node 2", inputs: ["in1"], outputs: [] });
    graph.addEdge({ from: "node1", to: "node2", fromOutput: "out1", toInput: "in1" });
    const edges = graph.getEdges();
    expect(edges.length).toBe(1);
  });

  test("should disconnect nodes", () => {
    const graph = new MaterialGraph();
    graph.addNode({ id: "node1", type: "input", name: "Node 1", inputs: [], outputs: ["out1"] });
    graph.addNode({ id: "node2", type: "output", name: "Node 2", inputs: ["in1"], outputs: [] });
    graph.addEdge({ from: "node1", to: "node2", fromOutput: "out1", toInput: "in1" });
    graph.removeEdge("node1", "node2");
    const edges = graph.getEdges();
    expect(edges.length).toBe(0);
  });

  test("should validate graph", () => {
    const graph = new MaterialGraph();
    graph.addNode({ id: "node1", type: "input", name: "Node 1", inputs: [], outputs: [] });
    expect(graph.validate()).toBe(true);
  });

  test("should clear graph", () => {
    const graph = new MaterialGraph();
    graph.addNode({ id: "node1", type: "input", name: "Node 1", inputs: [], outputs: [] });
    graph.clear();
    expect(graph.getNodes().length).toBe(0);
  });
});
