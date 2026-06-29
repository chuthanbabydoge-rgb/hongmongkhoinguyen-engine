import { Plugin, PluginState } from "./Plugin.js";

export type PluginLifecycleEvent = "load" | "validate" | "resolve" | "activate" | "deactivate" | "unload" | "error";

export interface PluginLifecycleState {
  state: PluginState;
  timestamp: number;
  error?: string;
}

export class PluginLifecycleManager {
  private states = new Map<string, PluginLifecycleState[]>();

  transition(pluginName: string, from: PluginState, to: PluginState): boolean {
    const validTransitions: Record<PluginState, PluginState[]> = {
      unloaded: ["loaded", "error"],
      loaded: ["activated", "unloaded", "error"],
      activated: ["deactivated", "error"],
      deactivated: ["activated", "unloaded", "error"],
      error: ["unloaded"]
    };

    const allowed = validTransitions[from];
    if (!allowed.includes(to)) {
      return false;
    }

    this.recordState(pluginName, to);
    return true;
  }

  private recordState(pluginName: string, state: PluginState, error?: string): void {
    const history = this.states.get(pluginName) ?? [];
    history.push({
      state,
      timestamp: Date.now(),
      error
    });
    this.states.set(pluginName, history);
  }

  getHistory(pluginName: string): PluginLifecycleState[] {
    return this.states.get(pluginName) ?? [];
  }

  getCurrentState(pluginName: string): PluginState {
    const history = this.states.get(pluginName);
    return history?.[history.length - 1]?.state ?? "unloaded";
  }
}
