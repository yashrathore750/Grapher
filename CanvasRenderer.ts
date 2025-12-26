import { LayoutEdge } from './Layout';
import { Viewport } from './Viewport';

export interface PositionedNode {
  id: string;
  x: number;
  y: number;
}

export interface RenderStyle {
  nodeColor?: string;
  nodeRadius?: number;
  edgeColor?: string;
  edgeWidth?: number;
}

export class CanvasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private rafId: number | null = null;
  private nodes: PositionedNode[] = [];
  private edges: LayoutEdge[] = [];
  private viewport: Viewport;
  private draggedNode: PositionedNode | null = null;
  private isPanning: boolean = false;
  private lastPointerPos: { x: number; y: number } | null = null;
  
  // Style configuration with defaults
  private nodeRadius: number;
  private nodeColor: string;
  private edgeColor: string;
  private edgeWidth: number;

  constructor(canvas: HTMLCanvasElement, style?: RenderStyle) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = ctx;
    this.viewport = new Viewport();

    // Apply style configuration with defaults
    this.nodeRadius = style?.nodeRadius ?? 20;
    this.nodeColor = style?.nodeColor ?? '#666';
    this.edgeColor = style?.edgeColor ?? '#999';
    this.edgeWidth = style?.edgeWidth ?? 1;

    // Attach pointer event listeners for dragging
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    
    // Attach wheel event for zooming
    this.canvas.addEventListener('wheel', this.onWheel);
  }

  render(nodes: PositionedNode[], edges: LayoutEdge[]): void {
    // Store data for render loop
    this.nodes = nodes;
    this.edges = edges;

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw edges first (so they appear behind nodes)
    this.drawEdges(edges, nodes);

    // Draw nodes on top
    this.drawNodes(nodes);
  }

  start(): void {
    if (this.rafId !== null) return; // Already running

    const loop = () => {
      // Clear canvas
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Draw edges first (so they appear behind nodes)
      this.drawEdges(this.edges, this.nodes);

      // Draw nodes on top
      this.drawNodes(this.nodes);

      // Schedule next frame
      this.rafId = requestAnimationFrame(loop);
    };

    // Start the loop
    this.rafId = requestAnimationFrame(loop);
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private onPointerDown = (event: PointerEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    const screenX = event.clientX - rect.left;
    const screenY = event.clientY - rect.top;

    // Convert to world coordinates
    const worldPos = this.viewport.screenToWorld(screenX, screenY);

    // Hit test nodes (check in reverse order - last drawn is on top)
    let nodeHit = false;
    for (let i = this.nodes.length - 1; i >= 0; i--) {
      const node = this.nodes[i];
      const dx = worldPos.x - node.x;
      const dy = worldPos.y - node.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance <= this.nodeRadius) {
        this.draggedNode = node;
        nodeHit = true;
        break;
      }
    }

    // If no node was hit, start panning
    if (!nodeHit) {
      this.isPanning = true;
      this.lastPointerPos = { x: screenX, y: screenY };
    }
  };

  private onPointerMove = (event: PointerEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    const screenX = event.clientX - rect.left;
    const screenY = event.clientY - rect.top;

    // Handle node dragging
    if (this.draggedNode) {
      const worldPos = this.viewport.screenToWorld(screenX, screenY);
      this.draggedNode.x = worldPos.x;
      this.draggedNode.y = worldPos.y;
      return;
    }

    // Handle panning
    if (this.isPanning && this.lastPointerPos) {
      const dx = screenX - this.lastPointerPos.x;
      const dy = screenY - this.lastPointerPos.y;
      this.viewport.pan(dx, dy);
      this.lastPointerPos = { x: screenX, y: screenY };
    }
  };

  private onPointerUp = (): void => {
    this.draggedNode = null;
    this.isPanning = false;
    this.lastPointerPos = null;
  };

  private onWheel = (event: WheelEvent): void => {
    event.preventDefault();

    const rect = this.canvas.getBoundingClientRect();
    const screenX = event.clientX - rect.left;
    const screenY = event.clientY - rect.top;

    // Get world position before zoom
    const worldBefore = this.viewport.screenToWorld(screenX, screenY);

    // Calculate new scale (zoom in/out)
    const currentState = this.viewport.getState();
    const zoomFactor = event.deltaY > 0 ? 0.9 : 1.1;
    const newScale = currentState.scale * zoomFactor;

    // Clamp scale to reasonable limits
    const clampedScale = Math.max(0.1, Math.min(5, newScale));
    this.viewport.setScale(clampedScale);

    // Get world position after zoom
    const worldAfter = this.viewport.screenToWorld(screenX, screenY);

    // Adjust offset to keep the same world point under cursor
    const dx = (worldAfter.x - worldBefore.x) * clampedScale;
    const dy = (worldAfter.y - worldBefore.y) * clampedScale;
    this.viewport.pan(dx, dy);
  };

  private drawEdges(edges: LayoutEdge[], nodes: PositionedNode[]): void {
    // Create lookup map for quick position access
    const positionMap = new Map<string, PositionedNode>();
    for (const node of nodes) {
      positionMap.set(node.id, node);
    }

    this.ctx.strokeStyle = this.edgeColor;
    this.ctx.lineWidth = this.edgeWidth;

    for (const edge of edges) {
      const source = positionMap.get(edge.source);
      const target = positionMap.get(edge.target);

      // Skip edge if either node doesn't exist
      if (!source || !target) continue;

      // Transform world coordinates to screen coordinates
      const sourceScreen = this.viewport.worldToScreen(source.x, source.y);
      const targetScreen = this.viewport.worldToScreen(target.x, target.y);

      this.ctx.beginPath();
      this.ctx.moveTo(sourceScreen.x, sourceScreen.y);
      this.ctx.lineTo(targetScreen.x, targetScreen.y);
      this.ctx.stroke();
    }
  }

  private drawNodes(nodes: PositionedNode[]): void {
    this.ctx.fillStyle = this.nodeColor;

    for (const node of nodes) {
      // Transform world coordinates to screen coordinates
      const screenPos = this.viewport.worldToScreen(node.x, node.y);
      
      this.ctx.beginPath();
      this.ctx.arc(screenPos.x, screenPos.y, this.nodeRadius, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }
}
