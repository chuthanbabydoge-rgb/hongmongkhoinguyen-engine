"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneContextFactory = void 0;
var SceneLogger_js_1 = require("./SceneLogger.js");
var SceneContextFactory = /** @class */ (function () {
    function SceneContextFactory() {
    }
    SceneContextFactory.create = function (runtime, workspace, project, framework, plugin, packageManager, configuration, container, events, asset, scene) {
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
            logger: new SceneLogger_js_1.SceneLogger(scene.id)
        };
    };
    return SceneContextFactory;
}());
exports.SceneContextFactory = SceneContextFactory;
