export interface RendererCapabilitiesData {
  supportsCompute: boolean;
  supportsRayTracing: boolean;
  supportsMeshShader: boolean;
  supportsGeometryShader: boolean;
  supportsTessellation: boolean;
  supportsInstancing: boolean;
  supportsMSAA: boolean;
  supportsHDR: boolean;
  supportsVR: boolean;
  supportsXR: boolean;
  supportsBindless: boolean;
}

export class RendererCapabilitiesManager {
  private capabilities = new Map<string, RendererCapabilitiesData>();

  setCapabilities(rendererId: string, capabilities: RendererCapabilitiesData): void {
    this.capabilities.set(rendererId, capabilities);
  }

  getCapabilities(rendererId: string): RendererCapabilitiesData | undefined {
    return this.capabilities.get(rendererId);
  }

  getDefaultCapabilities(): RendererCapabilitiesData {
    return {
      supportsCompute: false,
      supportsRayTracing: false,
      supportsMeshShader: false,
      supportsGeometryShader: false,
      supportsTessellation: false,
      supportsInstancing: true,
      supportsMSAA: true,
      supportsHDR: false,
      supportsVR: false,
      supportsXR: false,
      supportsBindless: false
    };
  }

  clear(): void {
    this.capabilities.clear();
  }
}
