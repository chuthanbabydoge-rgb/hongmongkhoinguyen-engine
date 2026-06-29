import { Editor } from "./Editor.js";
import { EditorContext } from "./EditorContext.js";

export class EditorFactory {
  static createEditor(id: string): Editor {
    return new Editor(id);
  }

  static createEditorWithContext(id: string, context: EditorContext): Editor {
    const editor = new Editor(id);
    return editor;
  }

  static createEditorWithProject(id: string, projectPath: string): Editor {
    const editor = new Editor(id);
    editor.setProjectPath(projectPath);
    return editor;
  }
}
