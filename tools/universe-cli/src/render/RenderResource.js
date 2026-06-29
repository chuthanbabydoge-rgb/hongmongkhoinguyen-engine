"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderResourceManager = void 0;
var RenderResourceManager = /** @class */ (function () {
    function RenderResourceManager() {
        this.resources = new Map();
    }
    RenderResourceManager.prototype.addResource = function (resource) {
        this.resources.set(resource.id, resource);
    };
    RenderResourceManager.prototype.getResource = function (id) {
        return this.resources.get(id);
    };
    RenderResourceManager.prototype.removeResource = function (id) {
        return this.resources.delete(id);
    };
    RenderResourceManager.prototype.incrementRef = function (id) {
        var resource = this.resources.get(id);
        if (resource) {
            resource.refCount++;
        }
    };
    RenderResourceManager.prototype.decrementRef = function (id) {
        var resource = this.resources.get(id);
        if (resource) {
            resource.refCount--;
            if (resource.refCount <= 0) {
                this.removeResource(id);
            }
        }
    };
    RenderResourceManager.prototype.listResources = function () {
        return Array.from(this.resources.values());
    };
    return RenderResourceManager;
}());
exports.RenderResourceManager = RenderResourceManager;
