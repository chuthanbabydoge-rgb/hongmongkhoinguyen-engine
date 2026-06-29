import { GeneratorRegistry } from "../generators/registry/GeneratorRegistry.js";
import { HongMongKhoiNguyenRegistry } from "./HongMongKhoiNguyenRegistry.js";

import { EngineGenerator } from "../generators/EngineGenerator.js";
import { ServiceGenerator } from "../generators/ServiceGenerator.js";
import { PluginGenerator } from "../generators/PluginGenerator.js";
import { SDKGenerator } from "../generators/SDKGenerator.js";
import { ModuleGenerator } from "../generators/ModuleGenerator.js";
import { ProjectGenerator } from "../generators/ProjectGenerator.js";

export const registry = new GeneratorRegistry();
export const hongMongKhoiNguyenRegistry = new HongMongKhoiNguyenRegistry();

registry.register(new EngineGenerator());
registry.register(new ServiceGenerator());
registry.register(new PluginGenerator());
registry.register(new SDKGenerator());
registry.register(new ModuleGenerator());
registry.register(new ProjectGenerator());