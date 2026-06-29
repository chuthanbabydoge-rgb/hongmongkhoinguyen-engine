"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderCameraManager = void 0;
var RenderCameraManager = /** @class */ (function () {
    function RenderCameraManager() {
        this.cameras = new Map();
    }
    RenderCameraManager.prototype.createCamera = function (id, fov, near, far) {
        if (fov === void 0) { fov = 60; }
        if (near === void 0) { near = 0.1; }
        if (far === void 0) { far = 1000; }
        var camera = {
            id: id,
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: 0, y: 0, z: 0 },
            fov: fov,
            near: near,
            far: far,
            aspect: 16 / 9,
            projection: "Perspective"
        };
        this.cameras.set(id, camera);
        return camera;
    };
    RenderCameraManager.prototype.getCamera = function (id) {
        return this.cameras.get(id);
    };
    RenderCameraManager.prototype.removeCamera = function (id) {
        return this.cameras.delete(id);
    };
    RenderCameraManager.prototype.listCameras = function () {
        return Array.from(this.cameras.values());
    };
    return RenderCameraManager;
}());
exports.RenderCameraManager = RenderCameraManager;
