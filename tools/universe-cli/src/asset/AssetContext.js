"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetContextFactory = void 0;
var AssetLogger_js_1 = require("./AssetLogger.js");
var AssetContextFactory = /** @class */ (function () {
    function AssetContextFactory() {
    }
    AssetContextFactory.create = function (runtime, workspace, project, framework, template, plugin, packageManager, configuration, container, events, asset) {
        return {
            runtime: runtime,
            workspace: workspace,
            project: project,
            framework: framework,
            template: template,
            plugin: plugin,
            package: packageManager,
            configuration: configuration,
            container: container,
            events: events,
            asset: asset,
            logger: new AssetLogger_js_1.AssetLogger(asset.id)
        };
    };
    return AssetContextFactory;
}());
exports.AssetContextFactory = AssetContextFactory;
