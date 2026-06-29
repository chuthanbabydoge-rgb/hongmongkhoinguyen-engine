"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginContextFactory = void 0;
var PluginLogger_js_1 = require("./PluginLogger.js");
var PluginContextFactory = /** @class */ (function () {
    function PluginContextFactory() {
    }
    PluginContextFactory.create = function (workspace, runtime, configuration, events, container, packageManager, plugin) {
        var logger = new PluginLogger_js_1.PluginLogger(plugin.name);
        return {
            workspace: workspace,
            runtime: runtime,
            configuration: configuration,
            events: events,
            container: container,
            packageManager: packageManager,
            logger: logger,
            plugin: plugin
        };
    };
    return PluginContextFactory;
}());
exports.PluginContextFactory = PluginContextFactory;
