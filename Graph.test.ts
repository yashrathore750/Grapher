import { describe, test, expect } from "vitest";
import { Graph } from "./Graph";

describe("Graph", () => {
  // Adding nodes
  test("should add a node", () => {
    const graph = new Graph();
    graph.addNode("A");

    const node = graph.getNode("A");
    expect(node).toBeDefined();
    expect(node?.id).toBe("A");
  });

  test("should not duplicate nodes", () => {
    const graph = new Graph();
    graph.addNode("A");
    graph.addNode("A");

    const node = graph.getNode("A");
    expect(node).toBeDefined();
    expect(node?.id).toBe("A");
  });

  test("should return undefined for non-existent node", () => {
    const graph = new Graph();
    const node = graph.getNode("Z");
    expect(node).toBeUndefined();
  });

  // Adding edges
  test("should add edge between existing nodes", () => {
    const graph = new Graph();
    graph.addNode("A");
    graph.addNode("B");
    graph.addEdge("A", "B");

    const neighbors = graph.getNeighbors("A");
    expect(neighbors).toContain("B");
  });

  test("should auto-create nodes when adding edge", () => {
    const graph = new Graph();
    graph.addEdge("A", "B");

    expect(graph.getNode("A")).toBeDefined();
    expect(graph.getNode("B")).toBeDefined();
    expect(graph.getNeighbors("A")).toContain("B");
  });

  test("should support directed edges", () => {
    const graph = new Graph();
    graph.addEdge("A", "B");

    expect(graph.getNeighbors("A")).toContain("B");
    expect(graph.getNeighbors("B")).not.toContain("A");
  });

  // Neighbor lookup
  test("should return all neighbors of a node", () => {
    const graph = new Graph();
    graph.addEdge("A", "B");
    graph.addEdge("A", "C");
    graph.addEdge("A", "D");

    const neighbors = graph.getNeighbors("A");
    expect(neighbors).toHaveLength(3);
    expect(neighbors).toContain("B");
    expect(neighbors).toContain("C");
    expect(neighbors).toContain("D");
  });

  test("should return empty array for node with no neighbors", () => {
    const graph = new Graph();
    graph.addNode("A");

    const neighbors = graph.getNeighbors("A");
    expect(neighbors).toEqual([]);
  });

  test("should return empty array for non-existent node", () => {
    const graph = new Graph();

    const neighbors = graph.getNeighbors("Z");
    expect(neighbors).toEqual([]);
  });

  // Duplicate edge prevention
  test("should prevent duplicate edges", () => {
    const graph = new Graph();
    graph.addEdge("A", "B");
    graph.addEdge("A", "B");
    graph.addEdge("A", "B");

    const neighbors = graph.getNeighbors("A");
    expect(neighbors).toHaveLength(1);
    expect(neighbors).toContain("B");
  });

  test("should allow edges in both directions", () => {
    const graph = new Graph();
    graph.addEdge("A", "B");
    graph.addEdge("B", "A");

    expect(graph.getNeighbors("A")).toContain("B");
    expect(graph.getNeighbors("B")).toContain("A");
  });
});
