export interface LifecycleContext {
  owner: string;
  state: "created" | "initializing" | "loading" | "loaded" | "starting" | "running" | "stopping" | "stopped" | "restarting" | "destroyed";
  metadata?: Record<string, unknown>;
}
