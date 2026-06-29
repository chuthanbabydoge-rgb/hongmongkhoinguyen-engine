"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderStageManager = void 0;
var ShaderStageManager = /** @class */ (function () {
    function ShaderStageManager() {
        this.stages = new Map();
    }
    ShaderStageManager.prototype.addStage = function (id, stage) {
        this.stages.set(id, stage);
    };
    ShaderStageManager.prototype.getStage = function (id) {
        return this.stages.get(id);
    };
    ShaderStageManager.prototype.listStages = function () {
        return Array.from(this.stages.values());
    };
    ShaderStageManager.prototype.clear = function () {
        this.stages.clear();
    };
    return ShaderStageManager;
}());
exports.ShaderStageManager = ShaderStageManager;
