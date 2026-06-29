"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RuntimeTask = void 0;
var RuntimeTask = /** @class */ (function () {
    function RuntimeTask(definition) {
        var _a, _b;
        this.id = definition.id;
        this.name = definition.name;
        this.description = definition.description;
        this.priority = (_a = definition.priority) !== null && _a !== void 0 ? _a : 100;
        this.enabled = (_b = definition.enabled) !== null && _b !== void 0 ? _b : true;
    }
    return RuntimeTask;
}());
exports.RuntimeTask = RuntimeTask;
