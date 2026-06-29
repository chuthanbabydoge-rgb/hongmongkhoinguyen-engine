export interface RenderTarget {
  id: string;
  width: number;
  height: number;
  format: string;
  colorAttachments: string[];
  depthAttachment?: string;
}

export class RenderTargetManager {
  private targets = new Map<string, RenderTarget>();

  createTarget(id: string, width: number, height: number, format: string): RenderTarget {
    const target: RenderTarget = {
      id,
      width,
      height,
      format,
      colorAttachments: [],
      depthAttachment: undefined
    };
    this.targets.set(id, target);
    return target;
  }

  getTarget(id: string): RenderTarget | undefined {
    return this.targets.get(id);
  }

  removeTarget(id: string): boolean {
    return this.targets.delete(id);
  }

  listTargets(): RenderTarget[] {
    return Array.from(this.targets.values());
  }
}
