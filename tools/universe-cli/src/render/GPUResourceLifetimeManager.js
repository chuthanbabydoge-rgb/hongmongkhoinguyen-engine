"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GPUResourceLifetimeManager = exports.ResourceLifetime = void 0;
var ResourceLifetime;
(function (ResourceLifetime) {
    ResourceLifetime["Transient"] = "transient";
    ResourceLifetime["Persistent"] = "persistent";
    ResourceLifetime["FrameGraph"] = "frameGraph";
})(ResourceLifetime || (exports.ResourceLifetime = ResourceLifetime = {}));
var GPUResourceLifetimeManager = /** @class */ (function () {
    function GPUResourceLifetimeManager() {
        this.resources = new Map();
        this.memoryBudget = 1024; // MB
        this.currentUsage = 0;
    }
    GPUResourceLifetimeManager.prototype.allocate = function (resource) {
        if (this.currentUsage + resource.size > this.memoryBudget) {
            this.evictResources(resource.size);
        }
        if (this.currentUsage + resource.size <= this.memoryBudget) {
            this.resources.set(resource.id, resource);
            this.currentUsage += resource.size;
            resource.lastUsed = Date.now();
            resource.refCount = 1;
            return true;
        }
        return false;
    };
    GPUResourceLifetimeManager.prototype.deallocate = function (resourceId) {
        var resource = this.resources.get(resourceId);
        if (resource) {
            resource.refCount--;
            if (resource.refCount <= 0) {
                this.currentUsage -= resource.size;
                this.resources.delete(resourceId);
            }
            return true;
        }
        return false;
    };
    GPUResourceLifetimeManager.prototype.acquire = function (resourceId) {
        var resource = this.resources.get(resourceId);
        if (resource) {
            resource.refCount++;
            resource.lastUsed = Date.now();
            return true;
        }
        return false;
    };
    GPUResourceLifetimeManager.prototype.release = function (resourceId) {
        return this.deallocate(resourceId);
    };
    GPUResourceLifetimeManager.prototype.evictResources = function (requiredSize) {
        var sorted = Array.from(this.resources.values())
            .filter(function (r) { return r.lifetime === ResourceLifetime.Transient; })
            .sort(function (a, b) { return a.lastUsed - b.lastUsed; });
        var freed = 0;
        for (var _i = 0, sorted_1 = sorted; _i < sorted_1.length; _i++) {
            var resource = sorted_1[_i];
            if (freed >= requiredSize)
                break;
            this.currentUsage -= resource.size;
            this.resources.delete(resource.id);
            freed += resource.size;
        }
    };
    GPUResourceLifetimeManager.prototype.setMemoryBudget = function (budget) {
        this.memoryBudget = budget;
    };
    GPUResourceLifetimeManager.prototype.getMemoryBudget = function () {
        return this.memoryBudget;
    };
    GPUResourceLifetimeManager.prototype.getCurrentUsage = function () {
        return this.currentUsage;
    };
    GPUResourceLifetimeManager.prototype.getStatistics = function () {
        var transient = 0;
        var persistent = 0;
        var frameGraph = 0;
        for (var _i = 0, _a = this.resources.values(); _i < _a.length; _i++) {
            var resource = _a[_i];
            switch (resource.lifetime) {
                case ResourceLifetime.Transient:
                    transient++;
                    break;
                case ResourceLifetime.Persistent:
                    persistent++;
                    break;
                case ResourceLifetime.FrameGraph:
                    frameGraph++;
                    break;
            }
        }
        return {
            total: this.resources.size,
            transient: transient,
            persistent: persistent,
            frameGraph: frameGraph
        };
    };
    GPUResourceLifetimeManager.prototype.clear = function () {
        this.resources.clear();
        this.currentUsage = 0;
    };
    return GPUResourceLifetimeManager;
}());
exports.GPUResourceLifetimeManager = GPUResourceLifetimeManager;
