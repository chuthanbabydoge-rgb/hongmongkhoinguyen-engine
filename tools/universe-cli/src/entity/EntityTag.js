"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityTagManager = void 0;
var EntityTagManager = /** @class */ (function () {
    function EntityTagManager() {
        this.tags = new Map();
    }
    EntityTagManager.prototype.addTag = function (entityId, tag) {
        if (!this.tags.has(entityId)) {
            this.tags.set(entityId, new Set());
        }
        this.tags.get(entityId).add(tag);
    };
    EntityTagManager.prototype.removeTag = function (entityId, tag) {
        var _a;
        (_a = this.tags.get(entityId)) === null || _a === void 0 ? void 0 : _a.delete(tag);
    };
    EntityTagManager.prototype.hasTag = function (entityId, tag) {
        var _a, _b;
        return (_b = (_a = this.tags.get(entityId)) === null || _a === void 0 ? void 0 : _a.has(tag)) !== null && _b !== void 0 ? _b : false;
    };
    EntityTagManager.prototype.getTags = function (entityId) {
        var _a;
        return Array.from((_a = this.tags.get(entityId)) !== null && _a !== void 0 ? _a : []);
    };
    EntityTagManager.prototype.findEntitiesByTag = function (tag) {
        var result = [];
        for (var _i = 0, _a = this.tags.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], entityId = _b[0], tags = _b[1];
            if (tags.has(tag)) {
                result.push(entityId);
            }
        }
        return result;
    };
    EntityTagManager.prototype.clearEntityTags = function (entityId) {
        this.tags.delete(entityId);
    };
    EntityTagManager.prototype.clearAll = function () {
        this.tags.clear();
    };
    return EntityTagManager;
}());
exports.EntityTagManager = EntityTagManager;
