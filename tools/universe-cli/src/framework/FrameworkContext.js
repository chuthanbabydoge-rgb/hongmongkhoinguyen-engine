"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkContextFactory = void 0;
var FrameworkLogger_js_1 = require("./FrameworkLogger.js");
var FrameworkContextFactory = /** @class */ (function () {
    function FrameworkContextFactory() {
    }
    FrameworkContextFactory.create = function (runtime, workspace, container, configuration, events, packageManager, pluginManager, framework) {
        return {
            runtime: runtime,
            workspace: workspace,
            container: container,
            configuration: configuration,
            events: events,
            packageManager: packageManager,
            pluginManager: pluginManager,
            framework: framework,
            logger: new FrameworkLogger_js_1.FrameworkLogger(framework.name)
        };
    };
    return FrameworkContextFactory;
}());
exports.FrameworkContextFactory = FrameworkContextFactory;
