"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldSpawnManager = void 0;
var WorldSpawnManager = /** @class */ (function () {
    function WorldSpawnManager() {
        this.spawnPoints = new Map();
    }
    WorldSpawnManager.prototype.addSpawnPoint = function (spawnPoint) {
        this.spawnPoints.set(spawnPoint.id, spawnPoint);
    };
    WorldSpawnManager.prototype.removeSpawnPoint = function (id) {
        this.spawnPoints.delete(id);
    };
    WorldSpawnManager.prototype.getSpawnPoint = function (id) {
        return this.spawnPoints.get(id);
    };
    WorldSpawnManager.prototype.getSpawnPointsByType = function (type) {
        return Array.from(this.spawnPoints.values()).filter(function (sp) { return sp.type === type; });
    };
    WorldSpawnManager.prototype.getAllSpawnPoints = function () {
        return Array.from(this.spawnPoints.values());
    };
    WorldSpawnManager.prototype.enableSpawnPoint = function (id) {
        var spawnPoint = this.spawnPoints.get(id);
        if (spawnPoint) {
            spawnPoint.enabled = true;
        }
    };
    WorldSpawnManager.prototype.disableSpawnPoint = function (id) {
        var spawnPoint = this.spawnPoints.get(id);
        if (spawnPoint) {
            spawnPoint.enabled = false;
        }
    };
    return WorldSpawnManager;
}());
exports.WorldSpawnManager = WorldSpawnManager;
