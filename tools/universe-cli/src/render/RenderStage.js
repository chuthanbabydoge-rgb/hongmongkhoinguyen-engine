"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderStageManager = void 0;
var RenderStageManager = /** @class */ (function () {
    function RenderStageManager() {
        this.stages = new Map();
    }
    RenderStageManager.prototype.addStage = function (stage) {
        this.stages.set(stage.type, stage);
    };
    RenderStageManager.prototype.removeStage = function (type) {
        return this.stages.delete(type);
    };
    RenderStageManager.prototype.getStage = function (type) {
        return this.stages.get(type);
    };
    RenderStageManager.prototype.executeAll = function () {
        var sorted = this.getSortedStages();
        for (var _i = 0, sorted_1 = sorted; _i < sorted_1.length; _i++) {
            var stage = sorted_1[_i];
            stage.execute();
        }
    };
    RenderStageManager.prototype.getSortedStages = function () {
        var priorityOrder = [
            "Prepare",
            "Cull",
            "Shadow",
            "Geometry",
            "Lighting",
            "Transparency",
            "PostProcess",
            "UI",
            "Present"
        ];
        var stages = Array.from(this.stages.values());
        return stages.sort(function (a, b) {
            var aIndex = priorityOrder.indexOf(a.type);
            var bIndex = priorityOrder.indexOf(b.type);
            if (aIndex !== bIndex)
                return aIndex - bIndex;
            return b.priority - a.priority;
        });
    };
    RenderStageManager.prototype.listStages = function () {
        return Array.from(this.stages.values());
    };
    return RenderStageManager;
}());
exports.RenderStageManager = RenderStageManager;
