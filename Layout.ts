export interface Position {
  x: number;
  y: number;
}

export interface LayoutNode {
  id: string;
}

export interface LayoutEdge {
  source: string;
  target: string;
}

export interface Layout {
  layout(nodes: LayoutNode[], edges: LayoutEdge[]): Map<string, Position>;
}
