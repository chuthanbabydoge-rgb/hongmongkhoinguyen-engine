"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectLifecycleManager = void 0;
var ProjectLifecycleManager = /** @class */ (function () {
    function ProjectLifecycleManager() {
        this.states = new Map();
        this.history = new Map();
    }
    ProjectLifecycleManager.prototype.transition = function (projectId, from, to) {
        var _a;
        var currentState = this.states.get(projectId);
        if (currentState !== from) {
            return false;
        }
        var validTransitions = {
            created: ["loaded"],
            loaded: ["validated"],
            validated: ["opened"],
            opened: ["running", "closed"],
            running: ["building", "closed"],
            building: ["built"],
            built: ["closed"],
            closed: ["disposed"],
            disposed: []
        };
        if (!validTransitions[from].includes(to)) {
            return false;
        }
        this.states.set(projectId, to);
        var history = (_a = this.history.get(projectId)) !== null && _a !== void 0 ? _a : [];
        history.push(to);
        this.history.set(projectId, history);
        return true;
    };
    ProjectLifecycleManager.prototype.getState = function (projectId) {
        return this.states.get(projectId);
    };
    ProjectLifecycleManager.prototype.setState = function (projectId, state) {
        this.states.set(projectId, state);
    };
    ProjectLifecycleManager.prototype.getHistory = function (projectId) {
        var _a;
        return (_a = this.history.get(projectId)) !== null && _a !== void 0 ? _a : [];
    };
    ProjectLifecycleManager.prototype.clear = function (projectId) {
        this.states.delete(projectId);
        this.history.delete(projectId);
    };
    ProjectLifecycleManager.prototype.clearAll = function () {
        this.states.clear();
        this.history.clear();
    };
    return ProjectLifecycleManager;
}());
exports.ProjectLifecycleManager = ProjectLifecycleManager;
