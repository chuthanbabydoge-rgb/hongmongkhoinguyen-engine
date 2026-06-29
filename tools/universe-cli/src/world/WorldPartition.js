"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldPartition = void 0;
var WorldPartition = /** @class */ (function () {
    function WorldPartition(type) {
        this.type = type;
    }
    WorldPartition.prototype.partition = function (world) {
        switch (this.type) {
            case "grid":
                return this.gridPartition(world);
            case "quad_tree":
                return this.quadTreePartition(world);
            case "octree":
                return this.octreePartition(world);
            case "custom":
                return this.customPartition(world);
            default:
                return [];
        }
    };
    WorldPartition.prototype.gridPartition = function (world) {
        return [];
    };
    WorldPartition.prototype.quadTreePartition = function (world) {
        return [];
    };
    WorldPartition.prototype.octreePartition = function (world) {
        return [];
    };
    WorldPartition.prototype.customPartition = function (world) {
        return [];
    };
    return WorldPartition;
}());
exports.WorldPartition = WorldPartition;
