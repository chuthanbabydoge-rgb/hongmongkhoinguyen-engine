"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IncludeManager = void 0;
var IncludeManager = /** @class */ (function () {
    function IncludeManager() {
        this.includes = new Map();
    }
    IncludeManager.prototype.addInclude = function (include) {
        this.includes.set(include.id, include);
    };
    IncludeManager.prototype.getInclude = function (id) {
        return this.includes.get(id);
    };
    IncludeManager.prototype.findByPath = function (path) {
        return Array.from(this.includes.values()).find(function (i) { return i.path === path; });
    };
    IncludeManager.prototype.listIncludes = function () {
        return Array.from(this.includes.values());
    };
    IncludeManager.prototype.clear = function () {
        this.includes.clear();
    };
    return IncludeManager;
}());
exports.IncludeManager = IncludeManager;
