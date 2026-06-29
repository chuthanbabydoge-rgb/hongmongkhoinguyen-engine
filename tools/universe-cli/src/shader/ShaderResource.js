"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceManager = void 0;
var ResourceManager = /** @class */ (function () {
    function ResourceManager() {
        this.resources = new Map();
    }
    ResourceManager.prototype.addResource = function (resource) {
        this.resources.set(resource.id, resource);
    };
    ResourceManager.prototype.getResource = function (id) {
        return this.resources.get(id);
    };
    ResourceManager.prototype.bindResource = function (id) {
        var resource = this.resources.get(id);
        if (resource) {
            resource.bound = true;
        }
    };
    ResourceManager.prototype.unbindResource = function (id) {
        var resource = this.resources.get(id);
        if (resource) {
            resource.bound = false;
        }
    };
    ResourceManager.prototype.listResources = function () {
        return Array.from(this.resources.values());
    };
    ResourceManager.prototype.clear = function () {
        this.resources.clear();
    };
    return ResourceManager;
}());
exports.ResourceManager = ResourceManager;
