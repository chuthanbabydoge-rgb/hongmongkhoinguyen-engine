"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityPrefabManager = void 0;
var EntityPrefabManager = /** @class */ (function () {
    function EntityPrefabManager() {
        this.prefabs = new Map();
    }
    EntityPrefabManager.prototype.createPrefab = function (id, name, rootEntity) {
        var prefab = {
            id: id,
            name: name,
            rootEntity: JSON.parse(JSON.stringify(rootEntity)),
            isNested: false
        };
        this.prefabs.set(id, prefab);
        return prefab;
    };
    EntityPrefabManager.prototype.instantiate = function (prefabId) {
        var prefab = this.prefabs.get(prefabId);
        return prefab ? JSON.parse(JSON.stringify(prefab.rootEntity)) : undefined;
    };
    EntityPrefabManager.prototype.override = function (prefabId, entity) {
        var prefab = this.prefabs.get(prefabId);
        if (prefab) {
            prefab.rootEntity = JSON.parse(JSON.stringify(entity));
            return true;
        }
        return false;
    };
    EntityPrefabManager.prototype.apply = function (prefabId, entity) {
        var prefab = this.prefabs.get(prefabId);
        if (prefab) {
            var cloned = JSON.parse(JSON.stringify(prefab.rootEntity));
            entity.transform = cloned.transform;
            entity.components = cloned.components;
            return true;
        }
        return false;
    };
    EntityPrefabManager.prototype.revert = function (prefabId, entity) {
        return this.apply(prefabId, entity);
    };
    EntityPrefabManager.prototype.createNestedPrefab = function (id, name, rootEntity, parentPrefabId) {
        var prefab = {
            id: id,
            name: name,
            rootEntity: JSON.parse(JSON.stringify(rootEntity)),
            isNested: true,
            parentPrefab: parentPrefabId
        };
        this.prefabs.set(id, prefab);
        return prefab;
    };
    EntityPrefabManager.prototype.get = function (prefabId) {
        return this.prefabs.get(prefabId);
    };
    EntityPrefabManager.prototype.list = function () {
        return Array.from(this.prefabs.values());
    };
    EntityPrefabManager.prototype.remove = function (prefabId) {
        this.prefabs.delete(prefabId);
    };
    return EntityPrefabManager;
}());
exports.EntityPrefabManager = EntityPrefabManager;
