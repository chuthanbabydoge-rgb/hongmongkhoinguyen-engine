export type CommandType =
  | "SetPipeline"
  | "SetShader"
  | "SetMaterial"
  | "SetTexture"
  | "SetBuffer"
  | "SetRenderTarget"
  | "SetViewport"
  | "SetScissor"
  | "Draw"
  | "DrawIndexed"
  | "Dispatch"
  | "Copy"
  | "Blit"
  | "Present";

export interface RenderCommand {
  type: CommandType;
  data: Record<string, unknown>;
}

export class CommandFactory {
  static setPipeline(pipelineId: string): RenderCommand {
    return { type: "SetPipeline", data: { pipelineId } };
  }

  static setShader(shaderId: string): RenderCommand {
    return { type: "SetShader", data: { shaderId } };
  }

  static setMaterial(materialId: string): RenderCommand {
    return { type: "SetMaterial", data: { materialId } };
  }

  static setTexture(slot: number, textureId: string): RenderCommand {
    return { type: "SetTexture", data: { slot, textureId } };
  }

  static setBuffer(slot: number, bufferId: string): RenderCommand {
    return { type: "SetBuffer", data: { slot, bufferId } };
  }

  static setRenderTarget(targetId: string): RenderCommand {
    return { type: "SetRenderTarget", data: { targetId } };
  }

  static setViewport(x: number, y: number, width: number, height: number): RenderCommand {
    return { type: "SetViewport", data: { x, y, width, height } };
  }

  static setScissor(x: number, y: number, width: number, height: number): RenderCommand {
    return { type: "SetScissor", data: { x, y, width, height } };
  }

  static draw(vertexCount: number, instanceCount: number = 1): RenderCommand {
    return { type: "Draw", data: { vertexCount, instanceCount } };
  }

  static drawIndexed(indexCount: number, instanceCount: number = 1): RenderCommand {
    return { type: "DrawIndexed", data: { indexCount, instanceCount } };
  }

  static dispatch(x: number, y: number, z: number): RenderCommand {
    return { type: "Dispatch", data: { x, y, z } };
  }

  static copy(src: string, dst: string): RenderCommand {
    return { type: "Copy", data: { src, dst } };
  }

  static blit(src: string, dst: string): RenderCommand {
    return { type: "Blit", data: { src, dst } };
  }

  static present(): RenderCommand {
    return { type: "Present", data: {} };
  }
}
