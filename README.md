# Grapher - Graph Visualization Library

A minimal, educational graph visualization library built incrementally in TypeScript. This library provides a simple, unified API for creating interactive graph visualizations with canvas-based rendering, force-directed layouts, and built-in interactions.

## Features

- **Simple API** - Single `GraphView` class handles everything
- **Force-Directed Layout** - Automatic positioning with physics simulation
- **Interactive** - Drag nodes, pan view, zoom with mouse wheel
- **Configurable Styling** - Customize colors, sizes, and widths
- **Framework-Agnostic** - Pure TypeScript + Canvas API, works anywhere
- **TypeScript Support** - Full type definitions included

## Quick Start

### Installation

Install from a local package file:

```bash
npm install path/to/grapher-0.1.0.tgz
```

Or if published to npm:

```bash
npm install grapher
```

### Basic Usage

```typescript
import { GraphView } from 'grapher';

// Get canvas element
const canvas = document.getElementById('canvas') as HTMLCanvasElement;

// Create graph with optional styling
const graph = new GraphView(canvas, {
  nodeColor: '#4A90E2',
  nodeRadius: 25,
  edgeColor: '#999',
  edgeWidth: 2
});

// Add nodes
graph.addNode('A');
graph.addNode('B');
graph.addNode('C');

// Add edges
graph.addEdge('A', 'B');
graph.addEdge('B', 'C');
graph.addEdge('A', 'C');

// Render the graph
graph.render();

// Clean up when done
// graph.destroy();
```

### Built-in Interactions

Once rendered, the graph supports:
- **Drag nodes** - Click and drag any node to reposition it
- **Pan view** - Click and drag on empty space to pan the entire view
- **Zoom** - Use mouse wheel to zoom in/out (zooms at cursor position)

### Complete HTML Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grapher Demo</title>
  <style>
    body { margin: 0; padding: 20px; font-family: sans-serif; }
    canvas { border: 1px solid #ccc; }
  </style>
</head>
<body>
  <h1>Graph Visualization</h1>
  <canvas id="canvas" width="800" height="600"></canvas>
  
  <script type="module">
    import { GraphView } from './node_modules/grapher/dist/index.js';
    
    const canvas = document.getElementById('canvas');
    const graph = new GraphView(canvas, {
      nodeColor: '#4A90E2',
      nodeRadius: 20,
      edgeColor: '#999',
      edgeWidth: 2
    });
    
    // Create a simple graph
    ['A', 'B', 'C', 'D', 'E'].forEach(id => graph.addNode(id));
    graph.addEdge('A', 'B');
    graph.addEdge('A', 'C');
    graph.addEdge('B', 'D');
    graph.addEdge('C', 'D');
    graph.addEdge('D', 'E');
    
    graph.render();
  </script>
</body>
</html>
```

## API Reference

### `GraphView`

The main class for creating and managing graph visualizations.

#### Constructor

```typescript
new GraphView(canvas: HTMLCanvasElement, style?: RenderStyle)
```

**Parameters:**
- `canvas` - The HTML canvas element to render to
- `style` (optional) - Styling options for the graph

#### Methods

##### `addNode(id: string): void`

Adds a node to the graph.

```typescript
graph.addNode('nodeId');
```

##### `addEdge(source: string, target: string): void`

Adds an edge between two nodes. Both nodes must exist.

```typescript
graph.addEdge('nodeA', 'nodeB');
```

##### `render(): void`

Computes the layout and starts rendering the graph with interactions enabled.

```typescript
graph.render();
```

##### `destroy(): void`

Stops the render loop and cleans up event listeners.

```typescript
graph.destroy();
```

### `RenderStyle`

Optional styling configuration object.

```typescript
interface RenderStyle {
  nodeColor?: string;    // Default: '#4A90E2'
  nodeRadius?: number;   // Default: 20
  edgeColor?: string;    // Default: '#999'
  edgeWidth?: number;    // Default: 2
}
```

**Example:**

```typescript
const style = {
  nodeColor: '#FF6B6B',
  nodeRadius: 30,
  edgeColor: '#4ECDC4',
  edgeWidth: 3
};

const graph = new GraphView(canvas, style);
```

## React Integration

The library works seamlessly with React. Here's an example component:

```typescript
import { useEffect, useRef } from 'react';
import { GraphView, type RenderStyle } from 'grapher';

interface GraphComponentProps {
  style?: RenderStyle;
}

export function GraphComponent({ style }: GraphComponentProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const graphRef = useRef<GraphView | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Create graph
    const graph = new GraphView(canvasRef.current, style);
    graphRef.current = graph;

    // Build your graph
    graph.addNode('A');
    graph.addNode('B');
    graph.addNode('C');
    graph.addNode('D');
    graph.addNode('E');
    
    graph.addEdge('A', 'B');
    graph.addEdge('A', 'C');
    graph.addEdge('B', 'D');
    graph.addEdge('C', 'D');
    graph.addEdge('D', 'E');

    // Render
    graph.render();

    // Cleanup on unmount
    return () => {
      graph.destroy();
    };
  }, [style]);

  return <canvas ref={canvasRef} width={800} height={600} />;
}
```

See the [grapher-demo](../grapher-demo) project for a complete React example with interactive style controls.

## Development Setup

### Prerequisites
- Node.js (v20.19+) and npm installed

### Clone and Install

1. **Navigate to the project directory:**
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

## Building and Packaging

### Build the Library

Compile TypeScript to JavaScript:

```bash
npm run build
```

This creates the `dist/` folder with:
- Compiled JavaScript files (`.js`)
- TypeScript declarations (`.d.ts`)
- Source maps (`.js.map`, `.d.ts.map`)

### Create a Package

Create a `.tgz` package file for distribution:

```bash
npm pack
```

This generates `grapher-0.1.0.tgz` containing only the `dist/` folder as specified in `package.json`.

### Install in a Consuming Application

From your application directory:

```bash
npm install path/to/grapher-0.1.0.tgz
```

Example:
```bash
cd c:\Projects\my-app
npm install ../Grapher/grapher-0.1.0.tgz
```

### Development Workflow

When making changes to the library:

1. Make your changes to the source files
2. Build: `npm run build`
3. Pack: `npm pack`
4. Reinstall in consuming app: `npm install ../Grapher/grapher-0.1.0.tgz`
5. Restart the consuming app's dev server

**Important:** Always rebuild and repack after changes. Applications use the compiled code from the `.tgz` package, not the source files.

## Architecture

### Public API

The library exposes a simple, unified API:

```
GraphView     → Main class for creating and managing graphs
RenderStyle   → Type definition for styling options
```

All internal classes (Graph, Layout, ForceLayout, CanvasRenderer, Viewport) are hidden and not exported.

### Internal Architecture

```
GraphView.ts        → Public API (orchestrates everything)
  ├── Graph.ts      → Data structure (nodes, edges, adjacency list)
  ├── ForceLayout.ts → Force-directed layout algorithm
  ├── CanvasRenderer.ts → Canvas rendering + interactions
  └── Viewport.ts   → Coordinate transformations (world ↔ screen)
```

### How It Works

1. **GraphView** - Single entry point, manages all internal components
2. **Graph** - Stores nodes and edges in an adjacency list
3. **ForceLayout** - Computes node positions using physics simulation (repulsion + attraction)
4. **Viewport** - Handles coordinate transformations for pan/zoom
5. **CanvasRenderer** - Draws to canvas, manages render loop, handles user input

### Data Flow

```
User calls addNode/addEdge
  ↓
GraphView stores in internal Graph
  ↓
User calls render()
  ↓
GraphView extracts data → ForceLayout computes positions
  ↓
CanvasRenderer draws and starts continuous render loop
  ↓
User interactions (drag, pan, zoom) update state
  ↓
requestAnimationFrame continuously redraws
```

### Key Design Principles

1. **Simple Public API**
   - Single `GraphView` class
   - Hide implementation details
   - Easy to use, hard to misuse

2. **Framework-Agnostic Core**
   - No React, Vue, or other frameworks
   - Pure TypeScript + Canvas API
   - Can be integrated into any project

3. **Separation of Concerns**
   - Graph: Data storage only
   - Layout: Position calculation only
   - Renderer: Drawing and interaction only
   - Viewport: Coordinate transformation only

4. **Incremental Development**
   - Built one component at a time
   - Minimal abstractions
   - Educational clarity over clever optimization

## Testing

Run the test suite:

```bash
npm test
```

Current test coverage:
- **Graph data structure** (11 tests)
  - Node and edge operations
  - Neighbor lookup
  - Duplicate prevention
  - Label support

Additional test files can be added for other components as needed.

## Roadmap

### What's Implemented ✅

- Simple, unified `GraphView` API
- Force-directed layout algorithm
- Canvas rendering with continuous render loop
- Interactive node dragging
- Pan and zoom (drag to pan, wheel to zoom)
- Viewport coordinate transformations
- Configurable styling (colors, sizes)
- TypeScript with full type definitions
- Test coverage for core data structure

### What's NOT Implemented Yet ❌

- Node labels rendering
- Edge labels rendering
- Multiple layout algorithms (circular, hierarchical, grid)
- Layout animation/transitions
- Performance optimizations (spatial indexing, dirty flags)
- Node/edge removal methods
- Event callbacks (click, hover, select)
- Multi-select nodes
- Undo/redo
- Export functionality (PNG, SVG, JSON)
- Dynamic graph updates (add/remove during render)

### Known Limitations

- Layout computed once (nodes don't re-layout after manual repositioning)
- No bounds checking (nodes can be dragged off-canvas)
- Fixed canvas size (no automatic responsive resizing)
- Render loop always active (no pause when idle)
- No collision detection between nodes
- Edge routing is always straight lines

## Next Steps

Potential enhancements in order of priority:

### 1. Node and Edge Labels
- Render text labels at node positions
- Support for edge labels along lines
- Handle label scaling with zoom
- Label positioning options

### 2. Graph Mutation
- Add `removeNode()` and `removeEdge()` methods
- Update layout dynamically after changes
- Smooth transitions for additions/removals

### 3. Advanced Styling
- Per-node styling (different colors/sizes)
- Per-edge styling (different colors/widths)
- Node shapes (circle, square, diamond)
- Edge styles (dashed, dotted, arrows)

### 4. Event System
- Node click/hover callbacks
- Edge click/hover callbacks
- Selection state management
- Custom event handlers

### 5. Performance Optimization
- Spatial indexing (quadtree) for hit testing
- Dirty flag rendering (only redraw on changes)
- Viewport culling (don't draw off-screen elements)
- WebGL renderer for large graphs (1000+ nodes)

### 6. Layout Improvements
- Continuous force simulation
- Alternative layouts (circular, hierarchical, tree)
- Layout constraints (fixed positions, groups)
- Smooth animation between layouts

## Project Structure

```
c:\Projects\Grapher\
├── dist/                 # Compiled output (generated by build)
│   ├── index.js
│   ├── index.d.ts
│   ├── GraphView.js
│   ├── GraphView.d.ts
│   └── ... (other compiled files)
├── node_modules/         # Dependencies
├── Graph.ts              # Core graph data structure
├── Graph.test.ts         # Tests for Graph
├── GraphView.ts          # Public API (unified interface)
├── Layout.ts             # Layout interface definitions
├── ForceLayout.ts        # Force-directed layout algorithm
├── CanvasRenderer.ts     # Canvas rendering + interactions
├── Viewport.ts           # Coordinate transformations
├── index.ts              # Public exports
├── package.json          # Package configuration
├── tsconfig.json         # TypeScript configuration
├── .gitignore            # Git ignore rules
├── COPILOT_GUIDELINES.md # Development principles
└── README.md             # This file
```

## License

Educational project - use freely.

