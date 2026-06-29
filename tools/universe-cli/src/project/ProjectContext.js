"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectContextFactory = void 0;
var ProjectLogger_js_1 = require("./ProjectLogger.js");
var ProjectContextFactory = /** @class */ (function () {
    function ProjectContextFactory() {
    }
    ProjectContextFactory.create = function (runtime, workspace, framework, plugin, packageManager, configuration, container, events, project) {
        return {
            runtime: runtime,
            workspace: workspace,
            framework: framework,
            plugin: plugin,
            package: packageManager,
            configuration: configuration,
            container: container,
            events: events,
            project: project,
            logger: new ProjectLogger_js_1.ProjectLogger(project.name)
        };
    };
    return ProjectContextFactory;
}());
exports.ProjectContextFactory = ProjectContextFactory;
