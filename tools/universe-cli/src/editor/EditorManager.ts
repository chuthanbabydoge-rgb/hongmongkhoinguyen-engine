import { Editor, EditorState } from "./Editor.js";
import { EditorRegistry } from "./EditorRegistry.js";
import { EditorContext } from "./EditorContext.js";
import { EditorLogger, LogLevel } from "./EditorLogger.js";
import { EditorValidator } from "./EditorValidator.js";
import { EditorStatistics } from "./EditorStatistics.js";

export class EditorManager {
  private static instance: EditorManager;
  private registry: EditorRegistry;
  private context: EditorContext;
  private logger: EditorLogger;
  private validator: EditorValidator;
  private statistics: EditorStatistics;
  private initialized: boolean;

  private constructor() {
    this.registry = new EditorRegistry();
    this.context = new EditorContext();
    this.logger = new EditorLogger();
    this.validator = new EditorValidator();
    this.statistics = new EditorStatistics();
    this.initialized = false;
  }

  static getInstance(): EditorManager {
    if (!EditorManager.instance) {
      EditorManager.instance = new EditorManager();
    }
    return EditorManager.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.logger.log(LogLevel.Info, "Editor Manager initialized");
    this.initialized = true;
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.registry.clear();
    this.logger.log(LogLevel.Info, "Editor Manager shutdown");
    this.initialized = false;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  getRegistry(): EditorRegistry {
    return this.registry;
  }

  getContext(): EditorContext {
    return this.context;
  }

  getLogger(): EditorLogger {
    return this.logger;
  }

  getValidator(): EditorValidator {
    return this.validator;
  }

  getStatistics(): EditorStatistics {
    return this.statistics;
  }

  createEditor(id: string): Editor {
    const editor = new Editor(id);
    this.registry.registerEditor(editor);
    this.statistics.incrementTotalEditors();
    this.logger.log(LogLevel.Info, `Created editor: ${id}`);
    return editor;
  }

  destroyEditor(id: string): void {
    const editor = this.registry.getEditor(id);
    if (editor) {
      this.registry.unregisterEditor(id);
      this.statistics.decrementTotalEditors();
      this.logger.log(LogLevel.Info, `Destroyed editor: ${id}`);
    }
  }
}
