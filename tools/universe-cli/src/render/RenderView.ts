export interface RenderView {
  id: string;
  viewport: { x: number; y: number; width: number; height: number };
  scissor: { x: number; y: number; width: number; height: number };
  clear: { r: number; g: number; b: number; a: number };
}

export class RenderViewManager {
  private views = new Map<string, RenderView>();

  createView(id: string, viewport: RenderView["viewport"], clear: RenderView["clear"]): RenderView {
    const view: RenderView = {
      id,
      viewport,
      scissor: { ...viewport },
      clear
    };
    this.views.set(id, view);
    return view;
  }

  getView(id: string): RenderView | undefined {
    return this.views.get(id);
  }

  removeView(id: string): boolean {
    return this.views.delete(id);
  }

  listViews(): RenderView[] {
    return Array.from(this.views.values());
  }
}
