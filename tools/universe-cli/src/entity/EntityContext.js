"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityContextFactory = void 0;
var EntityLogger_js_1 = require("./EntityLogger.js");
var EntityContextFactory = /** @class */ (function () {
    function EntityContextFactory() {
    }
    EntityContextFactory.create = function (runtime, workspace, project, framework, plugin, packageManager, configuration, container, events, asset, scene, world, entity) {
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
            entity: entity,
            logger: new EntityLogger_js_1.EntityLogger(entity.id)
        };
    };
    return EntityContextFactory;
}());
exports.EntityContextFactory = EntityContextFactory;
