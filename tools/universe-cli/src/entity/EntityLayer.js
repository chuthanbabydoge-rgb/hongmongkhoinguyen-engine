"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityLayerManager = void 0;
var EntityLayerManager = /** @class */ (function () {
    function EntityLayerManager() {
        this.layers = new Map();
    }
    EntityLayerManager.prototype.setLayer = function (entityId, layer) {
        this.layers.set(entityId, layer);
    };
    EntityLayerManager.prototype.getLayer = function (entityId) {
        return this.layers.get(entityId);
    };
    EntityLayerManager.prototype.findEntitiesByLayer = function (layer) {
        var result = [];
        for (var _i = 0, _a = this.layers.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], entityId = _b[0], entityLayer = _b[1];
            if (entityLayer === layer) {
                result.push(entityId);
            }
        }
        return result;
    };
    EntityLayerManager.prototype.removeEntity = function (entityId) {
        this.layers.delete(entityId);
    };
    EntityLayerManager.prototype.clearAll = function () {
        this.layers.clear();
    };
    return EntityLayerManager;
}());
exports.EntityLayerManager = EntityLayerManager;
