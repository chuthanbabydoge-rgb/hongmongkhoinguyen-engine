export type PluginState = "loaded" | "activated" | "deactivated" | "unloaded" | "error";

export interface Plugin {
  name: string;
  version: string;
  displayName?: string;
  description?: string;
  author?: string;
  engine: string;
  permissions: PluginPermission[];
  main: string;
  path: string;
  state: PluginState;
  enabled: boolean;
}

export type PluginPermission =
  | "filesystem"
  | "network"
  | "workspace"
  | "runtime"
  | "event"
  | "configuration"
  | "package"
  | "storage";

export interface PluginAPI {
  activate(context: unknown): Promise<void>;
  deactivate(context: unknown): Promise<void>;
  dispose(): Promise<void>;
}
