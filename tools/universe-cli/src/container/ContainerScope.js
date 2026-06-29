"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContainerScopeManager = void 0;
var ContainerScopeManager = /** @class */ (function () {
    function ContainerScopeManager() {
        this.scopedInstances = new Map();
    }
    ContainerScopeManager.prototype.get = function (scope, key) {
        var _a;
        return (_a = this.scopedInstances.get(scope)) === null || _a === void 0 ? void 0 : _a.get(key);
    };
    ContainerScopeManager.prototype.set = function (scope, key, value) {
        var _a;
        var scopeMap = (_a = this.scopedInstances.get(scope)) !== null && _a !== void 0 ? _a : new Map();
        scopeMap.set(key, value);
        this.scopedInstances.set(scope, scopeMap);
    };
    ContainerScopeManager.prototype.clear = function (scope) {
        if (scope) {
            this.scopedInstances.delete(scope);
            return;
        }
        this.scopedInstances.clear();
    };
    return ContainerScopeManager;
}());
exports.ContainerScopeManager = ContainerScopeManager;
