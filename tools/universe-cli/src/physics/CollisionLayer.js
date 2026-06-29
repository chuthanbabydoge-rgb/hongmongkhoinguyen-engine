"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollisionLayer = void 0;
var CollisionLayer = /** @class */ (function () {
    function CollisionLayer() {
        this.layers = new Map();
        // Initialize default layers
        this.layers.set(0, "Default");
        this.layers.set(1, "Static");
        this.layers.set(2, "Dynamic");
        this.layers.set(3, "Kinematic");
        this.layers.set(4, "Trigger");
        this.layers.set(5, "Player");
        this.layers.set(6, "Enemy");
        this.layers.set(7, "Projectile");
    }
    CollisionLayer.prototype.addLayer = function (layer, name) {
        if (layer < 0 || layer >= CollisionLayer.MAX_LAYERS) {
            return false;
        }
        this.layers.set(layer, name);
        return true;
    };
    CollisionLayer.prototype.removeLayer = function (layer) {
        return this.layers.delete(layer);
    };
    CollisionLayer.prototype.getLayerName = function (layer) {
        return this.layers.get(layer);
    };
    CollisionLayer.prototype.getLayerIndex = function (name) {
        for (var _i = 0, _a = this.layers.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], index = _b[0], layerName = _b[1];
            if (layerName === name) {
                return index;
            }
        }
        return undefined;
    };
    CollisionLayer.prototype.getLayers = function () {
        return new Map(this.layers);
    };
    CollisionLayer.prototype.getMaxLayers = function () {
        return CollisionLayer.MAX_LAYERS;
    };
    CollisionLayer.prototype.clear = function () {
        this.layers.clear();
    };
    CollisionLayer.MAX_LAYERS = 32;
    return CollisionLayer;
}());
exports.CollisionLayer = CollisionLayer;
