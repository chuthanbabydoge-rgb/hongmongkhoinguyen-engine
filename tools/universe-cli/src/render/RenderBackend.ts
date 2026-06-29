export type BackendType = "Null" | "OpenGL" | "Vulkan" | "DirectX12" | "Metal" | "WebGPU";

export abstract class RenderBackend {
  abstract readonly type: BackendType;
  abstract readonly name: string;

  abstract initialize(): Promise<boolean>;
  abstract shutdown(): void;
  abstract resize(width: number, height: number): void;
  abstract beginFrame(): void;
  abstract endFrame(): void;
  abstract present(): void;
}

export class NullRenderer extends RenderBackend {
  readonly type: BackendType = "Null";
  readonly name = "Null Renderer";

  async initialize(): Promise<boolean> {
    return true;
  }

  shutdown(): void {
    // No-op
  }

  resize(width: number, height: number): void {
    // No-op
  }

  beginFrame(): void {
    // No-op
  }

  endFrame(): void {
    // No-op
  }

  present(): void {
    // No-op
  }
}

export class OpenGLRenderer extends RenderBackend {
  readonly type: BackendType = "OpenGL";
  readonly name = "OpenGL Renderer";

  async initialize(): Promise<boolean> {
    // Stub
    return true;
  }

  shutdown(): void {
    // Stub
  }

  resize(width: number, height: number): void {
    // Stub
  }

  beginFrame(): void {
    // Stub
  }

  endFrame(): void {
    // Stub
  }

  present(): void {
    // Stub
  }
}

export class VulkanRenderer extends RenderBackend {
  readonly type: BackendType = "Vulkan";
  readonly name = "Vulkan Renderer";

  async initialize(): Promise<boolean> {
    // Stub
    return true;
  }

  shutdown(): void {
    // Stub
  }

  resize(width: number, height: number): void {
    // Stub
  }

  beginFrame(): void {
    // Stub
  }

  endFrame(): void {
    // Stub
  }

  present(): void {
    // Stub
  }
}

export class DirectX12Renderer extends RenderBackend {
  readonly type: BackendType = "DirectX12";
  readonly name = "DirectX 12 Renderer";

  async initialize(): Promise<boolean> {
    // Stub
    return true;
  }

  shutdown(): void {
    // Stub
  }

  resize(width: number, height: number): void {
    // Stub
  }

  beginFrame(): void {
    // Stub
  }

  endFrame(): void {
    // Stub
  }

  present(): void {
    // Stub
  }
}

export class MetalRenderer extends RenderBackend {
  readonly type: BackendType = "Metal";
  readonly name = "Metal Renderer";

  async initialize(): Promise<boolean> {
    // Stub
    return true;
  }

  shutdown(): void {
    // Stub
  }

  resize(width: number, height: number): void {
    // Stub
  }

  beginFrame(): void {
    // Stub
  }

  endFrame(): void {
    // Stub
  }

  present(): void {
    // Stub
  }
}

export class WebGPURenderer extends RenderBackend {
  readonly type: BackendType = "WebGPU";
  readonly name = "WebGPU Renderer";

  async initialize(): Promise<boolean> {
    // Stub
    return true;
  }

  shutdown(): void {
    // Stub
  }

  resize(width: number, height: number): void {
    // Stub
  }

  beginFrame(): void {
    // Stub
  }

  endFrame(): void {
    // Stub
  }

  present(): void {
    // Stub
  }
}
