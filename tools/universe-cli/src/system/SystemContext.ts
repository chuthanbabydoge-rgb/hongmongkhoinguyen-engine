import { System } from "./System.js";
import { SystemLogger } from "./SystemLogger.js";

export interface SystemContext {
  system: System;
  logger: SystemLogger;
  deltaTime: number;
  elapsedTime: number;
}

export class SystemContextFactory {
  static create(
    system: System,
    deltaTime: number,
    elapsedTime: number
  ): SystemContext {
    return {
      system,
      logger: new SystemLogger(system.id),
      deltaTime,
      elapsedTime
    };
  }
}
