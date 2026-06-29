import { EventEmitter } from "events";

export interface LifecycleStatus {
  state: "created" | "initializing" | "loading" | "loaded" | "starting" | "running" | "stopping" | "stopped" | "restarting" | "destroyed";
  lastError?: string;
}

export interface LifecycleEvents {
  lifecycleCreated: () => void;
  lifecycleStarted: () => void;
  lifecycleStopped: () => void;
  lifecycleDestroyed: () => void;
}

export declare interface Lifecycle {
  on(event: "lifecycleCreated", listener: () => void): this;
  on(event: "lifecycleStarted", listener: () => void): this;
  on(event: "lifecycleStopped", listener: () => void): this;
  on(event: "lifecycleDestroyed", listener: () => void): this;
  
  emit(event: "lifecycleCreated"): boolean;
  emit(event: "lifecycleStarted"): boolean;
  emit(event: "lifecycleStopped"): boolean;
  emit(event: "lifecycleDestroyed"): boolean;
}

export abstract class BaseLifecycle extends EventEmitter implements Lifecycle {
  protected state: LifecycleStatus["state"] = "created";
  protected lastError?: string;

  abstract initialize(): Promise<void>;
  abstract load(...args: unknown[]): Promise<void>;
  abstract start(): Promise<void>;
  abstract stop(): Promise<void>;
  abstract restart(): Promise<void>;
  abstract destroy(): Promise<void>;

  status(): LifecycleStatus {
    return {
      state: this.state,
      lastError: this.lastError
    };
  }

  protected setState(newState: LifecycleStatus["state"]): void {
    this.state = newState;
  }

  protected setError(error: string): void {
    this.lastError = error;
  }
}

export interface Lifecycle {
  initialize(): Promise<void>;
  load(...args: unknown[]): Promise<void>;
  start(): Promise<void>;
  stop(): Promise<void>;
  restart(): Promise<void>;
  destroy(): Promise<void>;
  status(): LifecycleStatus;
}
