"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialParameterManager = void 0;
var MaterialParameterManager = /** @class */ (function () {
    function MaterialParameterManager() {
        this.parameters = new Map();
    }
    MaterialParameterManager.prototype.addParameter = function (parameter) {
        this.parameters.set(parameter.name, parameter);
    };
    MaterialParameterManager.prototype.getParameter = function (name) {
        return this.parameters.get(name);
    };
    MaterialParameterManager.prototype.listParameters = function () {
        return Array.from(this.parameters.values());
    };
    MaterialParameterManager.prototype.clear = function () {
        this.parameters.clear();
    };
    return MaterialParameterManager;
}());
exports.MaterialParameterManager = MaterialParameterManager;
