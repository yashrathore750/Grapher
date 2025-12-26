import { Layout, LayoutNode, LayoutEdge, Position } from './Layout';

export class ForceLayout implements Layout {
  private iterations = 50;
  private repulsionStrength = 1000;
  private attractionStrength = 0.01;
  private damping = 0.9;

  layout(nodes: LayoutNode[], edges: LayoutEdge[]): Map<string, Position> {
    // Initialize positions randomly
    const positions = new Map<string, Position>();
    for (const node of nodes) {
      positions.set(node.id, {
        x: Math.random() * 400,
        y: Math.random() * 400
      });
    }

    // Initialize velocity for each node
    const velocities = new Map<string, Position>();
    for (const node of nodes) {
      velocities.set(node.id, { x: 0, y: 0 });
    }

    // Run simulation
    for (let iter = 0; iter < this.iterations; iter++) {
      const forces = new Map<string, Position>();
      
      // Initialize forces to zero
      for (const node of nodes) {
        forces.set(node.id, { x: 0, y: 0 });
      }

      // Calculate repulsion between all pairs of nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeA = nodes[i];
          const nodeB = nodes[j];
          
          const posA = positions.get(nodeA.id)!;
          const posB = positions.get(nodeB.id)!;
          
          const dx = posB.x - posA.x;
          const dy = posB.y - posA.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 0.1; // Avoid division by zero
          
          // Repulsive force (inverse of distance)
          const force = this.repulsionStrength / distance;
          const fx = (dx / distance) * force;
          const fy = (dy / distance) * force;
          
          // Apply force to both nodes (opposite directions)
          const forceA = forces.get(nodeA.id)!;
          const forceB = forces.get(nodeB.id)!;
          forceA.x -= fx;
          forceA.y -= fy;
          forceB.x += fx;
          forceB.y += fy;
        }
      }

      // Calculate attraction along edges
      for (const edge of edges) {
        const posSource = positions.get(edge.source);
        const posTarget = positions.get(edge.target);
        
        // Skip if either node doesn't exist
        if (!posSource || !posTarget) continue;
        
        const dx = posTarget.x - posSource.x;
        const dy = posTarget.y - posSource.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        // Attractive force (proportional to distance)
        const force = distance * this.attractionStrength;
        const fx = (dx / distance) * force;
        const fy = (dy / distance) * force;
        
        // Apply force to both nodes
        const forceSource = forces.get(edge.source)!;
        const forceTarget = forces.get(edge.target)!;
        forceSource.x += fx;
        forceSource.y += fy;
        forceTarget.x -= fx;
        forceTarget.y -= fy;
      }

      // Update positions using forces
      for (const node of nodes) {
        const force = forces.get(node.id)!;
        const velocity = velocities.get(node.id)!;
        const position = positions.get(node.id)!;
        
        // Update velocity with damping
        velocity.x = (velocity.x + force.x) * this.damping;
        velocity.y = (velocity.y + force.y) * this.damping;
        
        // Update position
        position.x += velocity.x;
        position.y += velocity.y;
      }
    }

    return positions;
  }
}
