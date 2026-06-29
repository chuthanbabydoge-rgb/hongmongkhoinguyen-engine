import { RenderFrame } from "./RenderFrame.js";
import { RenderCamera } from "./RenderCamera.js";
import { RenderView } from "./RenderView.js";
import { RenderTarget } from "./RenderTarget.js";
import { RenderStatistics } from "./RenderStatistics.js";
import { RenderSettings } from "./RenderSettings.js";

export interface RenderContext {
  frame: RenderFrame;
  camera: RenderCamera | null;
  view: RenderView | null;
  target: RenderTarget | null;
  statistics: RenderStatistics;
  settings: RenderSettings;
}

export class RenderContextManager {
  private context: RenderContext;

  constructor() {
    this.context = {
      frame: { id: 0, index: 0, timestamp: 0, deltaTime: 0, totalTime: 0 },
      camera: null,
      view: null,
      target: null,
      statistics: {
        frameCount: 0,
        drawCalls: 0,
        triangles: 0,
        vertices: 0,
        shaderSwitches: 0,
        materialSwitches: 0,
        textureBindings: 0,
        fps: 0,
        frameTime: 0
      },
      settings: {
        vsync: true,
        msaa: 1,
        hdr: false,
        gamma: 2.2,
        exposure: 1.0,
        bloom: true,
        shadows: true,
        ambientOcclusion: true,
        ssr: false,
        fog: true
      }
    };
  }

  getContext(): RenderContext {
    return this.context;
  }

  setCamera(camera: RenderCamera): void {
    this.context.camera = camera;
  }

  setView(view: RenderView): void {
    this.context.view = view;
  }

  setTarget(target: RenderTarget): void {
    this.context.target = target;
  }

  updateFrame(frame: RenderFrame): void {
    this.context.frame = frame;
  }
}
