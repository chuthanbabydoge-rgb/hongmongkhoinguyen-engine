import { SceneNodeImpl } from "../SceneNode.js";
import { SceneGraph } from "../SceneGraph.js";

describe("SceneGraph", () => {
  test("should create graph", () => {
    const rootNode = new SceneNodeImpl("root", "Root");
    const graph = new SceneGraph(rootNode);
    expect(graph).toBeDefined();
  });

  test("should traverse DFS", () => {
    const rootNode = new SceneNodeImpl("root", "Root");
    const graph = new SceneGraph(rootNode);
    const visited: string[] = [];
    graph.traverseDFS((node) => visited.push(node.id));
    expect(visited).toContain("root");
  });

  test("should query nodes", () => {
    const rootNode = new SceneNodeImpl("root", "Root");
    const graph = new SceneGraph(rootNode);
    const results = graph.query((node) => node.id === "root");
    expect(results.length).toBe(1);
  });
});
