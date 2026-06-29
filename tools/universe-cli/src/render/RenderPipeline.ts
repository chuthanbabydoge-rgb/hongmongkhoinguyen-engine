export type RenderPassType =
  | "Shadow"
  | "DepthPrePass"
  | "Opaque"
  | "Skybox"
  | "Transparent"
  | "Particle"
  | "PostProcess"
  | "UI"
  | "Debug"
  | "Present";

export interface RenderPass {
  id: string;
  name: string;
  type: RenderPassType;
  enabled: boolean;
  priority: number;
  inputs: string[];
  outputs: string[];
  execute(): void;
  setup(): void;
  cleanup(): void;
}

export class RenderPipeline {
  private passes = new Map<string, RenderPass>();
  private enabled = true;

  registerPass(pass: RenderPass): void {
    this.passes.set(pass.id, pass);
  }

  removePass(passId: string): boolean {
    return this.passes.delete(passId);
  }

  execute(): void {
    if (!this.enabled) return;

    const sortedPasses = this.getSortedPasses();
    for (const pass of sortedPasses) {
      if (pass.enabled) {
        pass.setup();
        pass.execute();
        pass.cleanup();
      }
    }
  }

  clear(): void {
    this.passes.clear();
  }

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  list(): RenderPass[] {
    return Array.from(this.passes.values());
  }

  getPass(passId: string): RenderPass | undefined {
    return this.passes.get(passId);
  }

  private getSortedPasses(): RenderPass[] {
    return Array.from(this.passes.values()).sort((a, b) => b.priority - a.priority);
  }
}
