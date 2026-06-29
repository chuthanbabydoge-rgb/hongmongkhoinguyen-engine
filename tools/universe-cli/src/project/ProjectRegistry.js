"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRegistry = void 0;
var ProjectRegistry = /** @class */ (function () {
    function ProjectRegistry() {
        this.projects = new Map();
    }
    ProjectRegistry.prototype.register = function (project) {
        this.projects.set(project.id, project);
    };
    ProjectRegistry.prototype.unregister = function (projectId) {
        return this.projects.delete(projectId);
    };
    ProjectRegistry.prototype.get = function (projectId) {
        return this.projects.get(projectId);
    };
    ProjectRegistry.prototype.getByName = function (name) {
        for (var _i = 0, _a = this.projects.values(); _i < _a.length; _i++) {
            var project = _a[_i];
            if (project.name === name) {
                return project;
            }
        }
        return undefined;
    };
    ProjectRegistry.prototype.getAll = function () {
        return Array.from(this.projects.values());
    };
    ProjectRegistry.prototype.has = function (projectId) {
        return this.projects.has(projectId);
    };
    ProjectRegistry.prototype.hasName = function (name) {
        return this.getByName(name) !== undefined;
    };
    ProjectRegistry.prototype.clear = function () {
        this.projects.clear();
    };
    return ProjectRegistry;
}());
exports.ProjectRegistry = ProjectRegistry;
