import { RenderPass, RenderPassType } from "./RenderPipeline.js";

export { RenderPass, RenderPassType };

export class BaseRenderPass implements RenderPass {
  id: string;
  name: string;
  type: RenderPassType;
  enabled: boolean;
  priority: number;
  inputs: string[];
  outputs: string[];

  constructor(id: string, name: string, type: RenderPassType, priority: number = 0) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.enabled = true;
    this.priority = priority;
    this.inputs = [];
    this.outputs = [];
  }

  execute(): void {
    // Override in subclasses
  }

  setup(): void {
    // Override in subclasses
  }

  cleanup(): void {
    // Override in subclasses
  }
}

export class ShadowPass extends BaseRenderPass {
  constructor(id: string = "shadow_pass") {
    super(id, "Shadow Pass", "Shadow", 100);
  }

  execute(): void {
    // Shadow rendering logic
  }
}

export class DepthPass extends BaseRenderPass {
  constructor(id: string = "depth_pass") {
    super(id, "Depth PrePass", "DepthPrePass", 90);
  }

  execute(): void {
    // Depth pre-pass logic
  }
}

export class OpaquePass extends BaseRenderPass {
  constructor(id: string = "opaque_pass") {
    super(id, "Opaque Pass", "Opaque", 80);
  }

  execute(): void {
    // Opaque rendering logic
  }
}

export class SkyboxPass extends BaseRenderPass {
  constructor(id: string = "skybox_pass") {
    super(id, "Skybox Pass", "Skybox", 70);
  }

  execute(): void {
    // Skybox rendering logic
  }
}

export class TransparentPass extends BaseRenderPass {
  constructor(id: string = "transparent_pass") {
    super(id, "Transparent Pass", "Transparent", 60);
  }

  execute(): void {
    // Transparent rendering logic
  }
}

export class ParticlePass extends BaseRenderPass {
  constructor(id: string = "particle_pass") {
    super(id, "Particle Pass", "Particle", 50);
  }

  execute(): void {
    // Particle rendering logic
  }
}

export class PostProcessPass extends BaseRenderPass {
  constructor(id: string = "postprocess_pass") {
    super(id, "PostProcess Pass", "PostProcess", 40);
  }

  execute(): void {
    // Post-processing logic
  }
}

export class UIPass extends BaseRenderPass {
  constructor(id: string = "ui_pass") {
    super(id, "UI Pass", "UI", 30);
  }

  execute(): void {
    // UI rendering logic
  }
}

export class DebugPass extends BaseRenderPass {
  constructor(id: string = "debug_pass") {
    super(id, "Debug Pass", "Debug", 20);
  }

  execute(): void {
    // Debug rendering logic
  }
}

export class PresentPass extends BaseRenderPass {
  constructor(id: string = "present_pass") {
    super(id, "Present Pass", "Present", 10);
  }

  execute(): void {
    // Present logic
  }
}
