import { GeneratorRegistry } from "../generator/registry/GeneratorRegistry.js";
import { HongMongKhoiNguyenRegistry } from "./HongMongKhoiNguyenRegistry.js";

import { EngineGenerator } from "../generator/EngineGenerator.js";
import { ServiceGenerator } from "../generator/ServiceGenerator.js";
import { PluginGenerator } from "../generator/PluginGenerator.js";
import { SDKGenerator } from "../generator/SDKGenerator.js";
import { ModuleGenerator } from "../generator/ModuleGenerator.js";
import { ProjectGenerator } from "../generator/ProjectGenerator.js";

export const registry = new GeneratorRegistry();
export const hongMongKhoiNguyenRegistry = new HongMongKhoiNguyenRegistry();

registry.register(new EngineGenerator());
registry.register(new ServiceGenerator());
registry.register(new PluginGenerator());
registry.register(new SDKGenerator());
registry.register(new ModuleGenerator());
registry.register(new ProjectGenerator());