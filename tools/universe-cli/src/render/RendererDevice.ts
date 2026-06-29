import { RenderBackend, BackendType } from "./RenderBackend.js";

export type RendererType = BackendType;

export interface RendererDevice {
  rendererName: string;
  vendor: string;
  driver: string;
  apiVersion: string;
  gpuName: string;
  gpuVendor: string;
  vram: number;
  maxTextureSize: number;
  maxRenderTargets: number;
  maxUniformBuffers: number;
  maxComputeUnits: number;
}

export function createRendererDevice(backend: RenderBackend): RendererDevice {
  const baseDevice: RendererDevice = {
    rendererName: backend.name,
    vendor: "Unknown",
    driver: "Unknown",
    apiVersion: "1.0.0",
    gpuName: "Unknown GPU",
    gpuVendor: "Unknown",
    vram: 0,
    maxTextureSize: 4096,
    maxRenderTargets: 8,
    maxUniformBuffers: 16,
    maxComputeUnits: 0
  };

  switch (backend.type) {
    case "OpenGL":
      return {
        ...baseDevice,
        vendor: "Khronos Group",
        driver: "OpenGL Driver",
        apiVersion: "4.6"
      };
    case "Vulkan":
      return {
        ...baseDevice,
        vendor: "Khronos Group",
        driver: "Vulkan Driver",
        apiVersion: "1.3"
      };
    case "DirectX12":
      return {
        ...baseDevice,
        vendor: "Microsoft",
        driver: "DirectX 12 Driver",
        apiVersion: "12.0"
      };
    case "Metal":
      return {
        ...baseDevice,
        vendor: "Apple",
        driver: "Metal Driver",
        apiVersion: "2.4"
      };
    case "WebGPU":
      return {
        ...baseDevice,
        vendor: "W3C",
        driver: "WebGPU Driver",
        apiVersion: "1.0"
      };
    default:
      return baseDevice;
  }
}

