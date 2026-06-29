"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollisionMatrix = void 0;
var CollisionMatrix = /** @class */ (function () {
    function CollisionMatrix() {
        this.matrix = [];
        for (var i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
            this.matrix[i] = [];
            for (var j = 0; j < CollisionMatrix.MAX_LAYERS; j++) {
                this.matrix[i][j] = 1; // All layers collide by default
            }
        }
    }
    CollisionMatrix.prototype.setCollision = function (layerA, layerB, collide) {
        if (layerA < 0 || layerA >= CollisionMatrix.MAX_LAYERS)
            return;
        if (layerB < 0 || layerB >= CollisionMatrix.MAX_LAYERS)
            return;
        this.matrix[layerA][layerB] = collide ? 1 : 0;
        this.matrix[layerB][layerA] = collide ? 1 : 0;
    };
    CollisionMatrix.prototype.getCollision = function (layerA, layerB) {
        if (layerA < 0 || layerA >= CollisionMatrix.MAX_LAYERS)
            return false;
        if (layerB < 0 || layerB >= CollisionMatrix.MAX_LAYERS)
            return false;
        return this.matrix[layerA][layerB] === 1;
    };
    CollisionMatrix.prototype.ignoreLayer = function (layer) {
        if (layer < 0 || layer >= CollisionMatrix.MAX_LAYERS)
            return;
        for (var i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
            this.matrix[layer][i] = 0;
            this.matrix[i][layer] = 0;
        }
    };
    CollisionMatrix.prototype.getLayerMask = function (layer) {
        if (layer < 0 || layer >= CollisionMatrix.MAX_LAYERS)
            return 0;
        var mask = 0;
        for (var i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
            if (this.matrix[layer][i] === 1) {
                mask |= (1 << i);
            }
        }
        return mask;
    };
    CollisionMatrix.prototype.clear = function () {
        for (var i = 0; i < CollisionMatrix.MAX_LAYERS; i++) {
            for (var j = 0; j < CollisionMatrix.MAX_LAYERS; j++) {
                this.matrix[i][j] = 1;
            }
        }
    };
    CollisionMatrix.MAX_LAYERS = 32;
    return CollisionMatrix;
}());
exports.CollisionMatrix = CollisionMatrix;
