export interface EventContext {
  eventId: string;
  eventType: string;
  timestamp: number;
  source?: string;
  metadata?: Record<string, unknown>;
}
