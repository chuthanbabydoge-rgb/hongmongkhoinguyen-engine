"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneRegistry = void 0;
var SceneRegistry = /** @class */ (function () {
    function SceneRegistry() {
        this.scenes = new Map();
    }
    SceneRegistry.prototype.register = function (scene) {
        this.scenes.set(scene.id, scene);
    };
    SceneRegistry.prototype.unregister = function (sceneId) {
        this.scenes.delete(sceneId);
    };
    SceneRegistry.prototype.find = function (sceneId) {
        return this.scenes.get(sceneId);
    };
    SceneRegistry.prototype.list = function () {
        return Array.from(this.scenes.values());
    };
    SceneRegistry.prototype.exists = function (sceneId) {
        return this.scenes.has(sceneId);
    };
    SceneRegistry.prototype.clear = function () {
        this.scenes.clear();
    };
    return SceneRegistry;
}());
exports.SceneRegistry = SceneRegistry;
