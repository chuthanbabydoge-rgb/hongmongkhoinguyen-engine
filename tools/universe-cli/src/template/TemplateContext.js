"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateContextFactory = void 0;
var TemplateLogger_js_1 = require("./TemplateLogger.js");
var TemplateContextFactory = /** @class */ (function () {
    function TemplateContextFactory() {
    }
    TemplateContextFactory.create = function (runtime, workspace, project, framework, plugin, packageManager, configuration, container, events, template) {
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
            template: template,
            logger: new TemplateLogger_js_1.TemplateLogger(template.id)
        };
    };
    return TemplateContextFactory;
}());
exports.TemplateContextFactory = TemplateContextFactory;
