export interface RenderAttachment {
  id: string;
  type: "Color" | "Depth" | "Stencil";
  format: string;
  loadAction: "Load" | "Clear" | "DontCare";
  storeAction: "Store" | "DontCare";
  clearValue: { r: number; g: number; b: number; a: number };
}

export class RenderAttachmentManager {
  private attachments = new Map<string, RenderAttachment>();

  createAttachment(id: string, type: RenderAttachment["type"], format: string): RenderAttachment {
    const attachment: RenderAttachment = {
      id,
      type,
      format,
      loadAction: "Clear",
      storeAction: "Store",
      clearValue: { r: 0, g: 0, b: 0, a: 1 }
    };
    this.attachments.set(id, attachment);
    return attachment;
  }

  getAttachment(id: string): RenderAttachment | undefined {
    return this.attachments.get(id);
  }

  removeAttachment(id: string): boolean {
    return this.attachments.delete(id);
  }

  listAttachments(): RenderAttachment[] {
    return Array.from(this.attachments.values());
  }
}
