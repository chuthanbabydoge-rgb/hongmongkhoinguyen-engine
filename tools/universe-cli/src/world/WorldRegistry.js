"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldRegistry = void 0;
var WorldRegistry = /** @class */ (function () {
    function WorldRegistry() {
        this.worlds = new Map();
    }
    WorldRegistry.prototype.register = function (world) {
        this.worlds.set(world.id, world);
    };
    WorldRegistry.prototype.unregister = function (worldId) {
        this.worlds.delete(worldId);
    };
    WorldRegistry.prototype.find = function (worldId) {
        return this.worlds.get(worldId);
    };
    WorldRegistry.prototype.list = function () {
        return Array.from(this.worlds.values());
    };
    WorldRegistry.prototype.exists = function (worldId) {
        return this.worlds.has(worldId);
    };
    WorldRegistry.prototype.clear = function () {
        this.worlds.clear();
    };
    return WorldRegistry;
}());
exports.WorldRegistry = WorldRegistry;
