export interface RendererConfiguration {
  type: string;
  width: number;
  height: number;
  fullscreen: boolean;
  vsync: boolean;
  multisample: number;
  targetFPS: number;
  quality: string;
}

export class RendererConfigurationManager {
  private configuration: RendererConfiguration = {
    type: "OpenGL",
    width: 1920,
    height: 1080,
    fullscreen: false,
    vsync: true,
    multisample: 4,
    targetFPS: 60,
    quality: "High"
  };

  getConfiguration(): RendererConfiguration {
    return { ...this.configuration };
  }

  setConfiguration(config: Partial<RendererConfiguration>): void {
    this.configuration = { ...this.configuration, ...config };
  }

  reset(): void {
    this.configuration = {
      type: "OpenGL",
      width: 1920,
      height: 1080,
      fullscreen: false,
      vsync: true,
      multisample: 4,
      targetFPS: 60,
      quality: "High"
    };
  }
}
