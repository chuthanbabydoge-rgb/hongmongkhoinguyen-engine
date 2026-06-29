export const EventTypes = {
  // Workspace Events
  WorkspaceCreated: "workspace.created",
  WorkspaceLoaded: "workspace.loaded",
  WorkspaceDestroyed: "workspace.destroyed",

  // Runtime Events
  RuntimeStarting: "runtime.starting",
  RuntimeStarted: "runtime.started",
  RuntimeStopped: "runtime.stopped",

  // Lifecycle Events
  LifecycleChanged: "lifecycle.changed",

  // Module Events
  ModuleInstalled: "module.installed",
  ModuleRemoved: "module.removed",

  // Plugin Events
  PluginLoaded: "plugin.loaded",
  PluginUnloaded: "plugin.unloaded",

  // Framework Events
  FrameworkLoaded: "framework.loaded",

  // Build Events
  BuildStarted: "build.started",
  BuildFinished: "build.finished",

  // Test Events
  TestStarted: "test.started",
  TestFinished: "test.finished"
} as const;

export type EventType = typeof EventTypes[keyof typeof EventTypes];
