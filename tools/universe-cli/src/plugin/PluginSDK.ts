import { PluginContext } from "./PluginContext.js";
import { BasePluginSDK, PluginSDK } from "./PluginAPI.js";

export function createPluginSDK(context: PluginContext): PluginSDK {
  return new BasePluginSDK(context);
}

export { PluginSDK, BasePluginSDK } from "./PluginAPI.js";
export { PluginContext, PluginContextFactory } from "./PluginContext.js";
