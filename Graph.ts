interface Node {
  id: string;
}

export class Graph {
  private readonly nodes: Map<string, Node>;
  private readonly edges: Map<string, Set<string>>; // adjacency list: sourceId -> Set<targetId>
  private readonly nodeLabels: Map<string, string>;
  private readonly edgeLabels: Map<string, string>; // key format: "sourceId->targetId"

  constructor() {
    this.nodes = new Map();
    this.edges = new Map();
    this.nodeLabels = new Map();
    this.edgeLabels = new Map();
  }

  addNode(id: string): void {
    if (!this.nodes.has(id)) {
      this.nodes.set(id, { id });
      this.edges.set(id, new Set()); // initialize empty adjacency set
    }
  }

  addNodeLabel(nodeId: string, label: string): void {
    if (this.nodes.has(nodeId)) {
      this.nodeLabels.set(nodeId, label);
    }
  }

  addEdge(sourceId: string, targetId: string): void {
    // Ensure both nodes exist
    if (!this.nodes.has(sourceId)) {
      this.addNode(sourceId);
    }
    if (!this.nodes.has(targetId)) {
      this.addNode(targetId);
    }

    // Add edge to adjacency list
    this.edges.get(sourceId)!.add(targetId);
  }

  addEdgeLabel(sourceId: string, targetId: string, label: string): void {
    const edgeKey = `${sourceId}->${targetId}`;
    // Only add label if edge exists
    if (this.edges.get(sourceId)?.has(targetId)) {
      this.edgeLabels.set(edgeKey, label);
    }
  }

  getNode(id: string): Node | undefined {
    return this.nodes.get(id);
  }

  getNeighbors(nodeId: string): string[] {
    const neighbors = this.edges.get(nodeId);
    return neighbors ? Array.from(neighbors) : [];
  }

  getAllNodes(): string[] {
    return Array.from(this.nodes.keys());
  }

  getAllEdges(): { source: string; target: string }[] {
    const edges: { source: string; target: string }[] = [];
    for (const [source, targets] of this.edges) {
      for (const target of targets) {
        edges.push({ source, target });
      }
    }
    return edges;
  }
}
