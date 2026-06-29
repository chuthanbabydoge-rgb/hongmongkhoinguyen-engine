"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkWorld = void 0;
var NetworkEntity_js_1 = require("./NetworkEntity.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkWorld = /** @class */ (function () {
    function NetworkWorld(id, settings) {
        this.entities = new Map();
        this.currentTick = 0;
        this.destroyed = false;
        this.id = id;
        this.settings = settings;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    NetworkWorld.prototype.createEntity = function (id) {
        var entity = new NetworkEntity_js_1.NetworkEntity(id);
        this.entities.set(id, entity);
        this.logger.debug("Created entity: ".concat(id, " in world: ").concat(this.id));
        return entity;
    };
    NetworkWorld.prototype.getEntity = function (id) {
        return this.entities.get(id);
    };
    NetworkWorld.prototype.removeEntity = function (id) {
        var entity = this.entities.get(id);
        if (entity) {
            entity.destroy();
            this.entities.delete(id);
            this.logger.debug("Removed entity: ".concat(id, " from world: ").concat(this.id));
        }
    };
    NetworkWorld.prototype.getEntities = function () {
        return Array.from(this.entities.values());
    };
    NetworkWorld.prototype.getTick = function () {
        return this.currentTick;
    };
    NetworkWorld.prototype.incrementTick = function () {
        this.currentTick++;
    };
    NetworkWorld.prototype.tick = function (deltaTime) {
        if (this.destroyed) {
            return;
        }
        this.incrementTick();
        for (var _i = 0, _a = this.entities.values(); _i < _a.length; _i++) {
            var entity = _a[_i];
            entity.tick(deltaTime);
        }
    };
    NetworkWorld.prototype.destroy = function () {
        if (this.destroyed) {
            return;
        }
        for (var _i = 0, _a = this.entities.values(); _i < _a.length; _i++) {
            var entity = _a[_i];
            entity.destroy();
        }
        this.entities.clear();
        this.destroyed = true;
        this.logger.info("Destroyed world: ".concat(this.id));
    };
    NetworkWorld.prototype.isDestroyed = function () {
        return this.destroyed;
    };
    return NetworkWorld;
}());
exports.NetworkWorld = NetworkWorld;
