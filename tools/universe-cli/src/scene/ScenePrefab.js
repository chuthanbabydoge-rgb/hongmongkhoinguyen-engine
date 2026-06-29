"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScenePrefabManager = void 0;
var ScenePrefabManager = /** @class */ (function () {
    function ScenePrefabManager() {
        this.prefabs = new Map();
    }
    ScenePrefabManager.prototype.createPrefab = function (id, name, rootNode) {
        var prefab = {
            id: id,
            name: name,
            rootNode: rootNode.clone(),
            isNested: false
        };
        this.prefabs.set(id, prefab);
        return prefab;
    };
    ScenePrefabManager.prototype.instantiate = function (prefabId) {
        var prefab = this.prefabs.get(prefabId);
        return prefab === null || prefab === void 0 ? void 0 : prefab.rootNode.clone();
    };
    ScenePrefabManager.prototype.updatePrefab = function (prefabId, rootNode) {
        var prefab = this.prefabs.get(prefabId);
        if (prefab) {
            prefab.rootNode = rootNode.clone();
            return true;
        }
        return false;
    };
    ScenePrefabManager.prototype.apply = function (prefabId, node) {
        var prefab = this.prefabs.get(prefabId);
        if (prefab) {
            var cloned = prefab.rootNode.clone();
            node.transform = cloned.transform;
            node.components = cloned.components;
            return true;
        }
        return false;
    };
    ScenePrefabManager.prototype.revert = function (prefabId, node) {
        return this.apply(prefabId, node);
    };
    ScenePrefabManager.prototype.createNestedPrefab = function (id, name, rootNode, parentPrefabId) {
        var prefab = {
            id: id,
            name: name,
            rootNode: rootNode.clone(),
            isNested: true,
            parentPrefab: parentPrefabId
        };
        this.prefabs.set(id, prefab);
        return prefab;
    };
    ScenePrefabManager.prototype.get = function (prefabId) {
        return this.prefabs.get(prefabId);
    };
    ScenePrefabManager.prototype.list = function () {
        return Array.from(this.prefabs.values());
    };
    ScenePrefabManager.prototype.remove = function (prefabId) {
        this.prefabs.delete(prefabId);
    };
    return ScenePrefabManager;
}());
exports.ScenePrefabManager = ScenePrefabManager;
