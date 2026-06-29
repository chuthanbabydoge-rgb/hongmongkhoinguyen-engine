export class EventLogger {
  log(action: string, eventType: string, id: string): void {
    console.log(`[event][${action}] ${eventType} (${id})`);
  }

  error(eventType: string, error: Error): void {
    console.error(`[event][error] ${eventType}: ${error.message}`);
  }
}
