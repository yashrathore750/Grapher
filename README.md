# Grapher - Graph Visualization Library

A minimal, educational graph visualization library built incrementally in TypeScript. This library demonstrates core concepts of graph rendering, force-directed layouts, and canvas-based interaction.

## What We've Built

A framework-agnostic graph visualization library with:
- ✅ **Graph data structure** with adjacency list
- ✅ **Force-directed layout** algorithm
- ✅ **Canvas renderer** with continuous rendering loop
- ✅ **Node dragging** interaction
- ✅ **Pan and zoom** - Drag to pan, wheel to zoom
- ✅ **Viewport system** for coordinate transformations
- ✅ **Configurable styling** - Colors, sizes, widths
- ✅ **Test coverage** for graph operations

## Current Features

### 1. Graph Management
- Add nodes and edges
- Directed graph support
- Label support for nodes and edges
- Efficient neighbor lookup

### 2. Layout Algorithm
- Basic force-directed layout (ForceLayout)
- Repulsion between all nodes
- Attraction along edges
- 50 iteration simulation

### 3. Canvas Rendering
- Draw nodes as circles
- Draw edges as straight lines
- Continuous render loop using requestAnimationFrame
- Proper z-ordering (edges behind nodes)

### 4. Interaction
- Node dragging with mouse/pointer
- Pan viewport by dragging empty space
- Zoom with mouse wheel at cursor position
- Coordinate transformation system (world ↔ screen)
- Hit testing for node selection

### 5. Configurable Styling
- Customizable node color and radius
- Customizable edge color and width
- Style configuration via RenderStyle interface
- Real-time style updates

## Setup

### Prerequisites
- Node.js and npm installed

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd c:\Projects\Grapher
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This installs:
   - TypeScript (for compilation)
   - Vitest (for testing)

3. **Run tests to verify setup:**
   ```bash
   npm test
   ```

## Usage

### Basic Example

To use the library, you need to create an HTML page with a canvas element. Here's a complete example:

#### 1. Create `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grapher Demo</title>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: sans-serif;
    }
    canvas {
      border: 1px solid #ccc;
      display: block;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <h1>Graph Visualization Demo</h1>
  <canvas id="canvas" width="800" height="600"></canvas>
  
  <script type="module" src="./demo.js"></script>
</body>
</html>
```

#### 2. Create `demo.ts`:

```typescript
import { Graph } from './Graph';
import { ForceLayout } from './ForceLayout';
import { CanvasRenderer, PositionedNode } from './CanvasRenderer';
import { LayoutNode, LayoutEdge } from './Layout';

// Create graph
const graph = new Graph();

// Add nodes
graph.addNode('A');
graph.addNode('B');
graph.addNode('C');
graph.addNode('D');
graph.addNode('E');

// Add edges
graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');
graph.addEdge('C', 'D');
graph.addEdge('D', 'E');

// Prepare data for layout
const layoutNodes: LayoutNode[] = [
  { id: 'A' },
  { id: 'B' },
  { id: 'C' },
  { id: 'D' },
  { id: 'E' }
];

const layoutEdges: LayoutEdge[] = [
  { source: 'A', target: 'B' },
  { source: 'A', target: 'C' },
  { source: 'B', target: 'D' },
  { source: 'C', target: 'D' },
  { source: 'D', target: 'E' }
];

// Compute layout
const layout = new ForceLayout();
const positions = layout.layout(layoutNodes, layoutEdges);

// Convert to positioned nodes
const positionedNodes: PositionedNode[] = layoutNodes.map(node => {
  const pos = positions.get(node.id)!;
  return {
    id: node.id,
    x: pos.x,
    y: pos.y
  };
});

// Setup renderer
const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const renderer = new CanvasRenderer(canvas, {
  nodeColor: '#4A90E2',
  nodeRadius: 25,
  edgeColor: '#7ED321',
  edgeWidth: 2
});

// Render and start loop
renderer.render(positionedNodes, layoutEdges);
renderer.start();
```

#### 3. Compile TypeScript:

```bash
npx tsc demo.ts --module esnext --target es2020 --lib es2020,dom
```

#### 4. Open `index.html` in a browser

You should see a graph with nodes you can drag around!

## Architecture

### Component Overview

```
Graph.ts           → Data structure (nodes, edges, adjacency list)
Layout.ts          → Interface for layout algorithms
ForceLayout.ts     → Force-directed layout implementation
CanvasRenderer.ts  → Canvas drawing + render loop + interactions
Viewport.ts        → Coordinate transformations (world ↔ screen)
index.ts           → Public API exports
```

### Data Flow

```
1. Create Graph → Add nodes/edges
2. Extract data → Convert to LayoutNode/LayoutEdge arrays
3. Compute Layout → ForceLayout produces positions
4. Render → CanvasRenderer draws to canvas
5. Interact → Drag nodes, positions update in real-time
```

### Key Design Principles

1. **Separation of Concerns**
   - Graph: Data only, no rendering
   - Layout: Position calculation only
   - Renderer: Drawing only

2. **Framework-Agnostic**
   - No React, Vue, or other frameworks
   - Pure TypeScript + Canvas API
   - Can be integrated into any project

3. **Incremental Development**
   - Each component built independently
   - Minimal abstractions
   - Educational clarity over performance

## Testing

Run the test suite:

```bash
npm test
```

Current test coverage:
- Graph data structure (11 tests)
- Node and edge operations
- Neighbor lookup
- Duplicate prevention

## Current Limitations

### What's NOT Implemented Yet

- ❌ Node labels rendering
- ❌ Edge labels rendering
- ❌ Multiple layout algorithms
- ❌ Animation/transitions
- ❌ Performance optimizations (spatial indexing, etc.)
- ❌ Undo/redo
- ❌ Export (PNG, SVG, JSON)
- ❌ Event system (click, hover callbacks)

### Known Issues

- Layout runs only once (nodes don't re-layout after dragging)
- No bounds checking (nodes can be dragged off-canvas)
- Fixed canvas size (no responsive resizing)
- Render loop always runs (no dirty flag optimization)

## Next Steps

### Immediate Enhancements

1. **Render Node Labels**
   - Draw text at node positions
   - Handle text sizing with zoom
   - Label positioning options

2. **Render Edge Labels**
   - Draw text along edges
   - Handle rotation and positioning

3. **Advanced Styling**
   - Per-node styling (different colors for different nodes)
   - Per-edge styling
   - Node shapes (circle, square, etc.)

### Future Features

4. **Layout Improvements**
   - Continuous force simulation (runs while dragging)
   - Alternative layouts (circular, hierarchical, grid)
   - Layout animation

5. **Advanced Interaction**
   - Multi-select nodes
   - Box selection
   - Context menu

6. **Performance**
   - Quadtree for hit testing
   - Dirty flag rendering (only redraw when needed)
   - WebGL renderer for large graphs

## Project Structure

```
c:\Projects\Grapher\
├── Graph.ts              # Core graph data structure
├── Graph.test.ts         # Tests for Graph
├── Layout.ts             # Layout interface
├── ForceLayout.ts        # Force-directed layout
├── CanvasRenderer.ts     # Canvas rendering + interactions
├── Viewport.ts           # Coordinate transformations
├── index.ts              # Public API exports
├── package.json          # Dependencies & build config
├── tsconfig.json         # TypeScript configuration
├── COPILOT_GUIDELINES.md # Development rules
└── README.md             # This file
```

## React Integration

The library can be used in React apps via npm link or as a published package. See the `grapher-demo` project for a complete React integration example with:
- Interactive style controls (color pickers, sliders)
- Real-time updates
- Pan, zoom, and drag interactions

## Development Philosophy

This library was built following strict incremental development rules:
- Work in very small steps
- Only one file modified per change
- No abstractions without explicit need
- Simple, readable code over cleverness
- Educational clarity prioritized

See [COPILOT_GUIDELINES.md](COPILOT_GUIDELINES.md) for the full development approach.

## License

Educational project - use freely.
