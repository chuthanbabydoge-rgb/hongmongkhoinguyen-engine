import { Renderer, BaseRenderer, createRendererId } from "./Renderer.js";
import { RenderBackend, BackendType, NullRenderer, OpenGLRenderer, VulkanRenderer, DirectX12Renderer, MetalRenderer, WebGPURenderer } from "./RenderBackend.js";
import { RenderPipeline } from "./RenderPipeline.js";
import { RenderGraph } from "./RenderGraph.js";
import { RenderCommandBuffer } from "./RenderCommandBuffer.js";

export class RendererFactory {
  createRenderer(backendType: BackendType): Renderer | null {
    let backend: RenderBackend;
    
    switch (backendType) {
      case "Null":
        backend = new NullRenderer();
        break;
      case "OpenGL":
        backend = new OpenGLRenderer();
        break;
      case "Vulkan":
        backend = new VulkanRenderer();
        break;
      case "DirectX12":
        backend = new DirectX12Renderer();
        break;
      case "Metal":
        backend = new MetalRenderer();
        break;
      case "WebGPU":
        backend = new WebGPURenderer();
        break;
      default:
        return null;
    }

    return new BaseRenderer(createRendererId(), backend);
  }

  create(type: BackendType): Renderer | null {
    return this.createRenderer(type);
  }

  createPipeline(): RenderPipeline {
    return new RenderPipeline();
  }

  createGraph(): RenderGraph {
    return new RenderGraph();
  }

  createCommandBuffer(): RenderCommandBuffer {
    return new RenderCommandBuffer();
  }

  destroy(renderer: Renderer): void {
    renderer.shutdown();
  }

  getDefaultBackendType(): BackendType {
    return "Null";
  }
}
