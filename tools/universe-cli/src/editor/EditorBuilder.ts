import { Editor, EditorState } from "./Editor.js";
import { EditorContext } from "./EditorContext.js";

export class EditorBuilder {
  private editor: Editor;
  private context: EditorContext;

  constructor(id: string) {
    this.editor = new Editor(id);
    this.context = new EditorContext();
  }

  withProjectPath(path: string): EditorBuilder {
    this.editor.setProjectPath(path);
    return this;
  }

  withState(state: EditorState): EditorBuilder {
    this.editor.setState(state);
    return this;
  }

  withMaxUndoSteps(steps: number): EditorBuilder {
    this.context.setMaxUndoSteps(steps);
    return this;
  }

  withAutosaveInterval(interval: number): EditorBuilder {
    this.context.setAutosaveInterval(interval);
    return this;
  }

  withShowGrid(show: boolean): EditorBuilder {
    this.context.setShowGrid(show);
    return this;
  }

  withSnapToGrid(snap: boolean): EditorBuilder {
    this.context.setSnapToGrid(snap);
    return this;
  }

  withGridSize(size: number): EditorBuilder {
    this.context.setGridSize(size);
    return this;
  }

  withTheme(theme: string): EditorBuilder {
    this.context.setTheme(theme);
    return this;
  }

  withLanguage(language: string): EditorBuilder {
    this.context.setLanguage(language);
    return this;
  }

  withProfilingEnabled(enabled: boolean): EditorBuilder {
    this.context.setProfilingEnabled(enabled);
    return this;
  }

  withConsoleEnabled(enabled: boolean): EditorBuilder {
    this.context.setConsoleEnabled(enabled);
    return this;
  }

  build(): { editor: Editor; context: EditorContext } {
    return {
      editor: this.editor,
      context: this.context
    };
  }
}
