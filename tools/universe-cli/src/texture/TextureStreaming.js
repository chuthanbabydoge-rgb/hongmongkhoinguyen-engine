"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureStreaming = void 0;
var TextureStreaming = /** @class */ (function () {
    function TextureStreaming() {
        this.priorities = new Map();
        this.memoryBudget = 512; // MB
    }
    TextureStreaming.prototype.load = function (texture, priority) {
        this.priorities.set(texture.id, {
            textureId: texture.id,
            priority: priority,
            requested: true,
            loaded: false
        });
    };
    TextureStreaming.prototype.unload = function (textureId) {
        this.priorities.delete(textureId);
    };
    TextureStreaming.prototype.preload = function (textureId) {
        var entry = this.priorities.get(textureId);
        if (entry) {
            entry.priority = 1000;
        }
    };
    TextureStreaming.prototype.getPriority = function (textureId) {
        var _a, _b;
        return (_b = (_a = this.priorities.get(textureId)) === null || _a === void 0 ? void 0 : _a.priority) !== null && _b !== void 0 ? _b : 0;
    };
    TextureStreaming.prototype.setMemoryBudget = function (budget) {
        this.memoryBudget = budget;
    };
    TextureStreaming.prototype.getMemoryBudget = function () {
        return this.memoryBudget;
    };
    TextureStreaming.prototype.listPriorities = function () {
        return Array.from(this.priorities.values());
    };
    TextureStreaming.prototype.clear = function () {
        this.priorities.clear();
    };
    return TextureStreaming;
}());
exports.TextureStreaming = TextureStreaming;
