"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityRegistry = void 0;
var EntityRegistry = /** @class */ (function () {
    function EntityRegistry() {
        this.entities = new Map();
        this.entitiesByUUID = new Map();
    }
    EntityRegistry.prototype.register = function (entity) {
        this.entities.set(entity.id, entity);
        this.entitiesByUUID.set(entity.uuid, entity);
    };
    EntityRegistry.prototype.unregister = function (entityId) {
        var entity = this.entities.get(entityId);
        if (entity) {
            this.entitiesByUUID.delete(entity.uuid);
        }
        this.entities.delete(entityId);
    };
    EntityRegistry.prototype.find = function (entityId) {
        return this.entities.get(entityId);
    };
    EntityRegistry.prototype.findByUUID = function (uuid) {
        return this.entitiesByUUID.get(uuid);
    };
    EntityRegistry.prototype.list = function () {
        return Array.from(this.entities.values());
    };
    EntityRegistry.prototype.exists = function (entityId) {
        return this.entities.has(entityId);
    };
    EntityRegistry.prototype.clear = function () {
        this.entities.clear();
        this.entitiesByUUID.clear();
    };
    return EntityRegistry;
}());
exports.EntityRegistry = EntityRegistry;
