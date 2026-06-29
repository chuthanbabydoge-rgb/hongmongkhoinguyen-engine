export type LifecycleStageName =
  | "created"
  | "initializing"
  | "loading"
  | "loaded"
  | "starting"
  | "running"
  | "stopping"
  | "stopped"
  | "restarting"
  | "destroyed";

export interface LifecycleStage {
  name: LifecycleStageName;
  hooks: string[];
}
