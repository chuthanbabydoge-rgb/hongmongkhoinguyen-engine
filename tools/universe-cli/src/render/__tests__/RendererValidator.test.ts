import { RendererValidator } from "../RendererValidator.js";
import { Renderer, createRendererId, RendererType } from "../Renderer.js";

describe("RendererValidator", () => {
  test("should create validator", () => {
    const validator = new RendererValidator();
    expect(validator).toBeDefined();
  });

  test("should validate valid renderer", () => {
    const validator = new RendererValidator();
    const renderer: Renderer = {
      id: createRendererId(),
      type: "OpenGL" as RendererType,
      device: {
        rendererName: "OpenGL",
        vendor: "Khronos",
        driver: "OpenGL Driver",
        apiVersion: "4.6",
        gpuName: "Test GPU",
        gpuVendor: "Test Vendor",
        vram: 4096,
        maxTextureSize: 4096,
        maxRenderTargets: 8,
        maxUniformBuffers: 16,
        maxComputeUnits: 0
      },
      initialized: false,
      running: false,
      init(): void {},
      shutdown(): void {},
      start(): void {},
      stop(): void {},
      pause(): void {},
      resume(): void {}
    };
    const result = validator.validate(renderer);
    expect(result.valid).toBe(true);
  });

  test("should validate invalid renderer", () => {
    const validator = new RendererValidator();
    const renderer = {} as Renderer;
    const result = validator.validate(renderer);
    expect(result.valid).toBe(false);
  });

  test("should validate current", () => {
    const validator = new RendererValidator();
    const valid = validator.validateCurrent();
    expect(valid).toBe(true);
  });
});
