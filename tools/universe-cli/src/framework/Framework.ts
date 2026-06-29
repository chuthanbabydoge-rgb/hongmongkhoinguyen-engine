import { FrameworkType } from "./FrameworkManifest.js";

export type FrameworkState = "created" | "loaded" | "validated" | "installed" | "initialized" | "running" | "stopped" | "disposed";

export type FrameworkPermission = "runtime" | "workspace" | "event" | "configuration" | "package" | "plugin" | "asset";

export interface FrameworkAPI {
  initialize(context: unknown): Promise<void>;
  start(context: unknown): Promise<void>;
  stop(context: unknown): Promise<void>;
  dispose(): Promise<void>;
}

export interface Framework {
  id: string;
  name: string;
  displayName: string;
  version: string;
  type: FrameworkType;
  author?: string;
  description?: string;
  engine: string;
  entry: string;
  dependencies: Record<string, string>;
  permissions: FrameworkPermission[];
  state: FrameworkState;
  enabled: boolean;
  installedAt?: number;
}
