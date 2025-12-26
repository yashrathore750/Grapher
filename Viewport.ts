export class Viewport {
  private offsetX: number;
  private offsetY: number;
  private scale: number;

  constructor(offsetX: number = 0, offsetY: number = 0, scale: number = 1) {
    this.offsetX = offsetX;
    this.offsetY = offsetY;
    this.scale = scale;
  }

  /**
   * Transform world coordinates to screen coordinates
   */
  worldToScreen(worldX: number, worldY: number): { x: number; y: number } {
    return {
      x: worldX * this.scale + this.offsetX,
      y: worldY * this.scale + this.offsetY
    };
  }

  /**
   * Transform screen coordinates to world coordinates
   */
  screenToWorld(screenX: number, screenY: number): { x: number; y: number } {
    return {
      x: (screenX - this.offsetX) / this.scale,
      y: (screenY - this.offsetY) / this.scale
    };
  }

  /**
   * Pan the viewport by delta amounts
   */
  pan(dx: number, dy: number): void {
    this.offsetX += dx;
    this.offsetY += dy;
  }

  /**
   * Set the zoom scale
   */
  setScale(scale: number): void {
    // Prevent invalid scale values
    if (scale > 0) {
      this.scale = scale;
    }
  }

  /**
   * Get current viewport state
   */
  getState(): { offsetX: number; offsetY: number; scale: number } {
    return {
      offsetX: this.offsetX,
      offsetY: this.offsetY,
      scale: this.scale
    };
  }
}
