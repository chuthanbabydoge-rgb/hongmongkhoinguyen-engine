import { PluginContext } from "./PluginContext.js";

export interface PluginCommand {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface PluginEvent {
  name: string;
  handler: (data: unknown) => void;
}

export interface PluginService {
  name: string;
  instance: unknown;
}

export interface PluginFramework {
  name: string;
  version: string;
}

export interface PluginGenerator {
  name: string;
  handler: (args: string[]) => Promise<void>;
}

export interface PluginSDK {
  registerCommand(command: PluginCommand): void;
  registerEvent(event: PluginEvent): void;
  registerService(service: PluginService): void;
  registerTemplate(template: { name: string; path: string }): void;
  registerFramework(framework: PluginFramework): void;
  registerGenerator(generator: PluginGenerator): void;
  unregisterCommand(name: string): void;
  unregisterEvent(name: string): void;
  unregisterService(name: string): void;
}

export class BasePluginSDK implements PluginSDK {
  constructor(private readonly context: PluginContext) {}

  registerCommand(command: PluginCommand): void {
    this.context.logger.info(`Registering command: ${command.name}`);
  }

  registerEvent(event: PluginEvent): void {
    this.context.logger.info(`Registering event: ${event.name}`);
  }

  registerService(service: PluginService): void {
    this.context.logger.info(`Registering service: ${service.name}`);
  }

  registerTemplate(template: { name: string; path: string }): void {
    this.context.logger.info(`Registering template: ${template.name}`);
  }

  registerFramework(framework: PluginFramework): void {
    this.context.logger.info(`Registering framework: ${framework.name}`);
  }

  registerGenerator(generator: PluginGenerator): void {
    this.context.logger.info(`Registering generator: ${generator.name}`);
  }

  unregisterCommand(name: string): void {
    this.context.logger.info(`Unregistering command: ${name}`);
  }

  unregisterEvent(name: string): void {
    this.context.logger.info(`Unregistering event: ${name}`);
  }

  unregisterService(name: string): void {
    this.context.logger.info(`Unregistering service: ${name}`);
  }
}
