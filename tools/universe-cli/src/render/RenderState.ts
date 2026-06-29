export interface BlendState {
  enabled: boolean;
  srcFactor: string;
  dstFactor: string;
  op: string;
}

export interface DepthState {
  enabled: boolean;
  writeEnabled: boolean;
  compareFunc: string;
}

export interface StencilState {
  enabled: boolean;
  front: { compareFunc: string; failOp: string; depthFailOp: string; passOp: string };
  back: { compareFunc: string; failOp: string; depthFailOp: string; passOp: string };
}

export interface CullState {
  enabled: boolean;
  mode: "Front" | "Back" | "FrontAndBack";
}

export interface RasterizerState {
  fillMode: "Solid" | "Wireframe";
  cullMode: "None" | "Front" | "Back";
  frontFace: "CW" | "CCW";
}

export interface RenderState {
  blend: BlendState;
  depth: DepthState;
  stencil: StencilState;
  cull: CullState;
  rasterizer: RasterizerState;
  viewport: { x: number; y: number; width: number; height: number };
  scissor: { x: number; y: number; width: number; height: number };
}

export class RenderStateManager {
  private state: RenderState = {
    blend: { enabled: false, srcFactor: "One", dstFactor: "Zero", op: "Add" },
    depth: { enabled: true, writeEnabled: true, compareFunc: "Less" },
    stencil: {
      enabled: false,
      front: { compareFunc: "Always", failOp: "Keep", depthFailOp: "Keep", passOp: "Keep" },
      back: { compareFunc: "Always", failOp: "Keep", depthFailOp: "Keep", passOp: "Keep" }
    },
    cull: { enabled: true, mode: "Back" },
    rasterizer: { fillMode: "Solid", cullMode: "Back", frontFace: "CCW" },
    viewport: { x: 0, y: 0, width: 0, height: 0 },
    scissor: { x: 0, y: 0, width: 0, height: 0 }
  };

  getState(): RenderState {
    return { ...this.state };
  }

  setState(state: Partial<RenderState>): void {
    this.state = { ...this.state, ...state };
  }

  setBlend(enabled: boolean): void {
    this.state.blend.enabled = enabled;
  }

  setDepth(enabled: boolean, writeEnabled: boolean): void {
    this.state.depth.enabled = enabled;
    this.state.depth.writeEnabled = writeEnabled;
  }

  setViewport(x: number, y: number, width: number, height: number): void {
    this.state.viewport = { x, y, width, height };
  }

  setScissor(x: number, y: number, width: number, height: number): void {
    this.state.scissor = { x, y, width, height };
  }
}
