import { EditorManager } from "./EditorManager.js";
import { Editor, EditorState } from "./Editor.js";
import { EditorContext } from "./EditorContext.js";
import { EditorRegistry } from "./EditorRegistry.js";
import { EditorFactory } from "./EditorFactory.js";
import { EditorBuilder } from "./EditorBuilder.js";
import { EditorWindow, WindowState } from "./EditorWindow.js";
import { EditorLayout, DockPosition } from "./EditorLayout.js";
import { EditorDocking } from "./EditorDocking.js";
import { EditorWorkspace } from "./EditorWorkspace.js";
import { SelectionManager } from "./SelectionManager.js";
import { Clipboard, ClipboardData } from "./Clipboard.js";
import { HistoryManager, HistoryAction } from "./HistoryManager.js";
import { UndoManager } from "./UndoManager.js";
import { RedoManager } from "./RedoManager.js";
import { Gizmo, GizmoType } from "./Gizmo.js";
import { Handle, HandleType } from "./Handle.js";
import { TransformHandle, TransformMode, CoordinateSpace } from "./TransformHandle.js";
import { EditorCamera, CameraMode } from "./EditorCamera.js";
import { Viewport, ViewportRect } from "./Viewport.js";
import { EditorPreferences } from "./EditorPreferences.js";
import { EditorSettings } from "./EditorSettings.js";
import { EditorCommand, CommandType, CommandHandler } from "./EditorCommand.js";
import { EditorShortcut, ShortcutKey, ShortcutRegistry } from "./EditorShortcut.js";
import { EditorMenu, MenuItem } from "./EditorMenu.js";
import { EditorToolbar, ToolType } from "./EditorToolbar.js";
import { EditorStatusBar, StatusBarInfo } from "./EditorStatusBar.js";
import { EditorValidator, ValidationResult } from "./EditorValidator.js";
import { EditorLogger, LogLevel, LogEntry } from "./EditorLogger.js";
import { EditorStatistics } from "./EditorStatistics.js";
import { HierarchyWindow, HierarchyItem } from "./HierarchyWindow.js";
import { InspectorWindow, Component, Property } from "./InspectorWindow.js";
import { SceneWindow, CameraMode as SceneCameraMode, ViewMode } from "./SceneWindow.js";
import { GameWindow, PlayState } from "./GameWindow.js";
import { AssetBrowserWindow, AssetItem } from "./AssetBrowserWindow.js";
import { ConsoleWindow } from "./ConsoleWindow.js";
import { ProfilerWindow, ProfilerData } from "./ProfilerWindow.js";

export class EditorSDK {
  private static instance: EditorSDK;
  private manager: EditorManager;
  private initialized: boolean;

  private constructor() {
    this.manager = EditorManager.getInstance();
    this.initialized = false;
  }

  static getInstance(): EditorSDK {
    if (!EditorSDK.instance) {
      EditorSDK.instance = new EditorSDK();
    }
    return EditorSDK.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.manager.initialize();
    this.initialized = true;
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.manager.shutdown();
    this.initialized = false;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  getManager(): EditorManager {
    return this.manager;
  }

  createEditor(id: string): Editor {
    return this.manager.createEditor(id);
  }

  destroyEditor(id: string): void {
    this.manager.destroyEditor(id);
  }

  getRegistry(): EditorRegistry {
    return this.manager.getRegistry();
  }

  getContext(): EditorContext {
    return this.manager.getContext();
  }

  getLogger(): EditorLogger {
    return this.manager.getLogger();
  }

  getValidator(): EditorValidator {
    return this.manager.getValidator();
  }

  getStatistics(): EditorStatistics {
    return this.manager.getStatistics();
  }
}

export {
  Editor,
  EditorState,
  EditorContext,
  EditorManager,
  EditorRegistry,
  EditorFactory,
  EditorBuilder,
  EditorWindow,
  WindowState,
  EditorLayout,
  DockPosition,
  EditorDocking,
  EditorWorkspace,
  SelectionManager,
  Clipboard,
  ClipboardData,
  HistoryManager,
  HistoryAction,
  UndoManager,
  RedoManager,
  Gizmo,
  GizmoType,
  Handle,
  HandleType,
  TransformHandle,
  TransformMode,
  CoordinateSpace,
  EditorCamera,
  CameraMode,
  Viewport,
  ViewportRect,
  EditorPreferences,
  EditorSettings,
  EditorCommand,
  CommandType,
  CommandHandler,
  EditorShortcut,
  ShortcutKey,
  ShortcutRegistry,
  EditorMenu,
  MenuItem,
  EditorToolbar,
  ToolType,
  EditorStatusBar,
  StatusBarInfo,
  EditorValidator,
  ValidationResult,
  EditorLogger,
  LogLevel,
  LogEntry,
  EditorStatistics,
  HierarchyWindow,
  HierarchyItem,
  InspectorWindow,
  Component,
  Property,
  SceneWindow,
  SceneCameraMode,
  ViewMode,
  GameWindow,
  PlayState,
  AssetBrowserWindow,
  AssetItem,
  ConsoleWindow,
  ProfilerWindow,
  ProfilerData
};
