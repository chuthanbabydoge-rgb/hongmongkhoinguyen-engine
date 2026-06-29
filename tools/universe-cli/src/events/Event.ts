export type EventPriority = "low" | "normal" | "high" | "critical";

export interface Event {
  type: string;
  timestamp: number;
  data?: unknown;
  source?: string;
  priority?: EventPriority;
  id: string;
}

export interface EventListener<T = unknown> {
  (event: Event & { data?: T }): void | Promise<void>;
}

export interface EventAsyncListener<T = unknown> {
  (event: Event & { data?: T }): Promise<void>;
}
