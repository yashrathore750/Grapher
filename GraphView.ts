import { Graph } from './Graph';
import { ForceLayout } from './ForceLayout';
import { CanvasRenderer, RenderStyle, PositionedNode } from './CanvasRenderer';
import { LayoutNode, LayoutEdge } from './Layout';

export class GraphView {
  private graph: Graph;
  private layout: ForceLayout;
  private renderer: CanvasRenderer;

  constructor(canvas: HTMLCanvasElement, style?: RenderStyle) {
    this.graph = new Graph();
    this.layout = new ForceLayout();
    this.renderer = new CanvasRenderer(canvas, style);
  }

  addNode(id: string): void {
    this.graph.addNode(id);
  }

  addEdge(source: string, target: string): void {
    this.graph.addEdge(source, target);
  }

  render(): void {
    // Extract all nodes and edges from graph
    const nodeIds = this.graph.getAllNodes();
    const graphEdges = this.graph.getAllEdges();
    
    // Prepare layout input
    const layoutNodes: LayoutNode[] = nodeIds.map(id => ({ id }));
    const layoutEdges: LayoutEdge[] = graphEdges.map(edge => ({
      source: edge.source,
      target: edge.target
    }));

    // Compute layout positions
    const positions = this.layout.layout(layoutNodes, layoutEdges);

    // Convert to positioned nodes
    const positionedNodes: PositionedNode[] = layoutNodes.map(node => {
      const pos = positions.get(node.id)!;
      return {
        id: node.id,
        x: pos.x,
        y: pos.y
      };
    });

    // Render and start animation loop
    this.renderer.render(positionedNodes, layoutEdges);
    this.renderer.start();
  }

  destroy(): void {
    this.renderer.stop();
  }
}
