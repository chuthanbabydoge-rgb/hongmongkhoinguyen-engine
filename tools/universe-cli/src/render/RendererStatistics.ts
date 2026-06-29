export interface RendererStatisticsData {
  drawCalls: number;
  triangles: number;
  vertices: number;
  fps: number;
  frameTime: number;
  gpuTime: number;
  cpuTime: number;
  memoryUsage: number;
  textureCount: number;
  meshCount: number;
}

export class RendererStatistics {
  private stats: RendererStatisticsData = {
    drawCalls: 0,
    triangles: 0,
    vertices: 0,
    fps: 0,
    frameTime: 0,
    gpuTime: 0,
    cpuTime: 0,
    memoryUsage: 0,
    textureCount: 0,
    meshCount: 0
  };

  getStats(): RendererStatisticsData {
    return { ...this.stats };
  }

  updateDrawCalls(count: number): void {
    this.stats.drawCalls = count;
  }

  updateTriangles(count: number): void {
    this.stats.triangles = count;
  }

  updateVertices(count: number): void {
    this.stats.vertices = count;
  }

  updateFPS(fps: number): void {
    this.stats.fps = fps;
  }

  updateFrameTime(time: number): void {
    this.stats.frameTime = time;
  }

  updateGPUTime(time: number): void {
    this.stats.gpuTime = time;
  }

  updateCPUTime(time: number): void {
    this.stats.cpuTime = time;
  }

  updateMemoryUsage(usage: number): void {
    this.stats.memoryUsage = usage;
  }

  updateTextureCount(count: number): void {
    this.stats.textureCount = count;
  }

  updateMeshCount(count: number): void {
    this.stats.meshCount = count;
  }

  reset(): void {
    this.stats = {
      drawCalls: 0,
      triangles: 0,
      vertices: 0,
      fps: 0,
      frameTime: 0,
      gpuTime: 0,
      cpuTime: 0,
      memoryUsage: 0,
      textureCount: 0,
      meshCount: 0
    };
  }
}
