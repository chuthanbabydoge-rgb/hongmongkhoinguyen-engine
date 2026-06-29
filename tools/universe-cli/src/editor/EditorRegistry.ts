import { Editor } from "./Editor.js";

export class EditorRegistry {
  private editors: Map<string, Editor>;

  constructor() {
    this.editors = new Map();
  }

  registerEditor(editor: Editor): void {
    this.editors.set(editor.getId(), editor);
  }

  unregisterEditor(id: string): void {
    this.editors.delete(id);
  }

  getEditor(id: string): Editor | undefined {
    return this.editors.get(id);
  }

  hasEditor(id: string): boolean {
    return this.editors.has(id);
  }

  getAllEditors(): Editor[] {
    return Array.from(this.editors.values());
  }

  getEditorCount(): number {
    return this.editors.size;
  }

  clear(): void {
    this.editors.clear();
  }
}
