"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventTypes = void 0;
exports.EventTypes = {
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
};
