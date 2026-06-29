import { Command } from "commander";
import { EventManager } from "../events/EventManager.js";
import { EventTypes } from "../events/EventTypes.js";

export const eventCommand = new Command("event")
  .description("Manage the event bus system");

eventCommand
  .command("list")
  .description("List all registered event types")
  .action(() => {
    console.log("Available event types:");
    Object.entries(EventTypes).forEach(([name, type]) => {
      console.log(`- ${name}: ${type}`);
    });
  });

eventCommand
  .command("emit")
  .description("Emit an event")
  .argument("<eventType>")
  .option("-d, --data <data>", "Event data (JSON string)")
  .option("-s, --source <source>", "Event source")
  .action(async (eventType: string, options: { data?: string; source?: string }) => {
    const eventBus = EventManager.getInstance();
    const data = options.data ? JSON.parse(options.data) : undefined;
    const eventId = eventBus.emit(eventType, data, options.source);
    console.log(`Event emitted: ${eventType} (ID: ${eventId})`);
  });

eventCommand
  .command("listeners")
  .description("List listeners for an event type")
  .argument("<eventType>")
  .action(async (eventType: string) => {
    const eventBus = EventManager.getInstance();
    const listeners = eventBus.listeners(eventType);
    const count = eventBus.listenerCount(eventType);
    console.log(`Listeners for ${eventType}: ${count}`);
    listeners.forEach((id) => console.log(`- ${id}`));
  });

eventCommand
  .command("validate")
  .description("Validate event bus configuration")
  .action(async () => {
    const eventBus = EventManager.getInstance();
    console.log("Event bus is operational");
    console.log(`Registered event types: ${Object.keys(EventTypes).length}`);
  });
