"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldContextFactory = void 0;
var WorldLogger_js_1 = require("./WorldLogger.js");
var WorldContextFactory = /** @class */ (function () {
    function WorldContextFactory() {
    }
    WorldContextFactory.create = function (runtime, workspace, project, framework, plugin, packageManager, configuration, container, events, asset, scene, world) {
        return {
            runtime: runtime,
            workspace: workspace,
            project: project,
            framework: framework,
            plugin: plugin,
            package: packageManager,
            configuration: configuration,
            container: container,
            events: events,
            asset: asset,
            scene: scene,
            world: world,
            logger: new WorldLogger_js_1.WorldLogger(world.id)
        };
    };
    return WorldContextFactory;
}());
exports.WorldContextFactory = WorldContextFactory;
