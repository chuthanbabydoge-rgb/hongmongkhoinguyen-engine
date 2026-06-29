"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateLifecycleManager = void 0;
var TemplateLifecycleManager = /** @class */ (function () {
    function TemplateLifecycleManager() {
        this.states = new Map();
        this.history = new Map();
    }
    TemplateLifecycleManager.prototype.transition = function (templateId, from, to) {
        var _a;
        var currentState = this.states.get(templateId);
        if (currentState !== from) {
            return false;
        }
        var validTransitions = {
            created: ["loaded"],
            loaded: ["validated"],
            validated: ["installed"],
            installed: ["enabled"],
            enabled: ["generating", "disabled"],
            generating: ["generated"],
            generated: ["enabled"],
            disabled: ["disposed"],
            disposed: []
        };
        if (!validTransitions[from].includes(to)) {
            return false;
        }
        this.states.set(templateId, to);
        var history = (_a = this.history.get(templateId)) !== null && _a !== void 0 ? _a : [];
        history.push(to);
        this.history.set(templateId, history);
        return true;
    };
    TemplateLifecycleManager.prototype.getState = function (templateId) {
        return this.states.get(templateId);
    };
    TemplateLifecycleManager.prototype.setState = function (templateId, state) {
        this.states.set(templateId, state);
    };
    TemplateLifecycleManager.prototype.getHistory = function (templateId) {
        var _a;
        return (_a = this.history.get(templateId)) !== null && _a !== void 0 ? _a : [];
    };
    TemplateLifecycleManager.prototype.clear = function (templateId) {
        this.states.delete(templateId);
        this.history.delete(templateId);
    };
    TemplateLifecycleManager.prototype.clearAll = function () {
        this.states.clear();
        this.history.clear();
    };
    return TemplateLifecycleManager;
}());
exports.TemplateLifecycleManager = TemplateLifecycleManager;
