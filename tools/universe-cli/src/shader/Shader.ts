export type ShaderStage =
  | "Vertex"
  | "Fragment"
  | "Pixel"
  | "Geometry"
  | "TessellationControl"
  | "TessellationEvaluation"
  | "Compute"
  | "Mesh"
  | "Task"
  | "RayGeneration"
  | "AnyHit"
  | "ClosestHit"
  | "Miss"
  | "Intersection"
  | "Callable";

export type ShaderLanguage = "GLSL" | "HLSL" | "WGSL" | "MSL" | "SPIRV";

export type CompilationTarget =
  | "OpenGL"
  | "OpenGLES"
  | "DirectX11"
  | "DirectX12"
  | "Vulkan"
  | "Metal"
  | "WebGPU";

export interface Shader {
  id: string;
  name: string;
  stage: ShaderStage;
  language: ShaderLanguage;
  source: string;
  entryPoint: string;
  target: CompilationTarget;
  compiled: boolean;
  validated: boolean;
  reflected: boolean;
}

export function createShaderId(): string {
  return `shader_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
