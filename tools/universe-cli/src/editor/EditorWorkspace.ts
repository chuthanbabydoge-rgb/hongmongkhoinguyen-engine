import { Editor } from "./Editor.js";
import { EditorWindow } from "./EditorWindow.js";
import { EditorLayout } from "./EditorLayout.js";
import { EditorDocking } from "./EditorDocking.js";
import { SelectionManager } from "./SelectionManager.js";
import { Clipboard } from "./Clipboard.js";
import { HistoryManager } from "./HistoryManager.js";
import { EditorPreferences } from "./EditorPreferences.js";

export class EditorWorkspace {
  private editor: Editor;
  private openedProjects: string[];
  private openedScenes: string[];
 private windows: Map<string, EditorWindow>;
  private layout: EditorLayout;
  private docking: EditorDocking;
  private selectionManager: SelectionManager;
  private clipboard: Clipboard;
  private historyManager: HistoryManager;
  private preferences: EditorPreferences;

  constructor(editor: Editor) {
    this.editor = editor;
    this.openedProjects = [];
    this.openedScenes = [];
    this.windows = new Map();
    this.layout = new EditorLayout();
    this.docking = new EditorDocking();
    this.selectionManager = new SelectionManager();
    this.clipboard = new Clipboard();
    this.historyManager = new HistoryManager();
    this.preferences = new EditorPreferences();
  }

  getEditor(): Editor {
    return this.editor;
  }

  getOpenedProjects(): string[] {
    return this.openedProjects;
  }

  openProject(path: string): void {
    if (!this.openedProjects.includes(path)) {
      this.openedProjects.push(path);
    }
  }

  closeProject(path: string): void {
    const index = this.openedProjects.indexOf(path);
    if (index !== -1) {
      this.openedProjects.splice(index, 1);
    }
  }

  getOpenedScenes(): string[] {
    return this.openedScenes;
  }

  openScene(path: string): void {
    if (!this.openedScenes.includes(path)) {
      this.openedScenes.push(path);
    }
  }

  closeScene(path: string): void {
    const index = this.openedScenes.indexOf(path);
    if (index !== -1) {
      this.openedScenes.splice(index, 1);
    }
  }

  getWindows(): Map<string, EditorWindow> {
    return this.windows;
  }

  addWindow(window: EditorWindow): void {
    this.windows.set(window.getId(), window);
  }

  removeWindow(id: string): void {
    this.windows.delete(id);
  }

  getWindow(id: string): EditorWindow | undefined {
    return this.windows.get(id);
  }

  getLayout(): EditorLayout {
    return this.layout;
  }

  getDocking(): EditorDocking {
    return this.docking;
  }

  getSelectionManager(): SelectionManager {
    return this.selectionManager;
  }

  getClipboard(): Clipboard {
    return this.clipboard;
  }

  getHistoryManager(): HistoryManager {
    return this.historyManager;
  }

  getPreferences(): EditorPreferences {
    return this.preferences;
  }

  saveWorkspace(): void {
    const windowArray = Array.from(this.windows.values());
    this.layout.saveLayout("default", windowArray);
  }

  loadWorkspace(): void {
    const layoutData = this.layout.loadLayout("default");
    if (layoutData) {
    }
  }

  resetWorkspace(): void {
    this.layout.resetLayout();
    this.windows.clear();
    this.selectionManager.clear();
    this.clipboard.clear();
    this.historyManager.clear();
  }
}
