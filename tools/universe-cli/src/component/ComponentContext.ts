import { Component } from "./Component.js";
import { ComponentLogger } from "./ComponentLogger.js";

export interface ComponentContext {
  component: Component;
  logger: ComponentLogger;
  deltaTime: number;
  elapsedTime: number;
}

export class ComponentContextFactory {
  static create(
    component: Component,
    deltaTime: number,
    elapsedTime: number
  ): ComponentContext {
    return {
      component,
      logger: new ComponentLogger(component.id),
      deltaTime,
      elapsedTime
    };
  }
}
