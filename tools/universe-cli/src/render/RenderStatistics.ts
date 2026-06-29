export interface RenderStatistics {
  frameCount: number;
  drawCalls: number;
  triangles: number;
  vertices: number;
  shaderSwitches: number;
  materialSwitches: number;
  textureBindings: number;
  fps: number;
  frameTime: number;
}

export class RenderStatisticsManager {
  private stats: RenderStatistics = {
    frameCount: 0,
    drawCalls: 0,
    triangles: 0,
    vertices: 0,
    shaderSwitches: 0,
    materialSwitches: 0,
    textureBindings: 0,
    fps: 0,
    frameTime: 0
  };

  private lastFrameTime = 0;

  beginFrame(): void {
    this.lastFrameTime = performance.now();
  }

  endFrame(): void {
    const now = performance.now();
    this.stats.frameTime = now - this.lastFrameTime;
    this.stats.frameCount++;
    this.stats.fps = 1000 / this.stats.frameTime;
  }

  addDrawCall(triangleCount: number, vertexCount: number): void {
    this.stats.drawCalls++;
    this.stats.triangles += triangleCount;
    this.stats.vertices += vertexCount;
  }

  addShaderSwitch(): void {
    this.stats.shaderSwitches++;
  }

  addMaterialSwitch(): void {
    this.stats.materialSwitches++;
  }

  addTextureBinding(): void {
    this.stats.textureBindings++;
  }

  getStatistics(): RenderStatistics {
    return { ...this.stats };
  }

  reset(): void {
    this.stats = {
      frameCount: 0,
      drawCalls: 0,
      triangles: 0,
      vertices: 0,
      shaderSwitches: 0,
      materialSwitches: 0,
      textureBindings: 0,
      fps: 0,
      frameTime: 0
    };
  }
}
