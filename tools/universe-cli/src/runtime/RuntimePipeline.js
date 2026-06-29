"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RuntimePipeline = void 0;
var RuntimePipeline = /** @class */ (function () {
    function RuntimePipeline() {
        this.stages = [];
    }
    RuntimePipeline.prototype.addStage = function (name, steps) {
        this.stages.push({ id: "".concat(this.stages.length + 1, "-").concat(name), name: name, steps: steps });
    };
    RuntimePipeline.prototype.getStages = function () {
        return this.stages;
    };
    RuntimePipeline.buildPipeline = function () {
        var pipeline = new RuntimePipeline();
        pipeline.addStage("beforeStart", ["prepare"]);
        pipeline.addStage("start", ["start"]);
        pipeline.addStage("afterStart", ["ready"]);
        pipeline.addStage("beforeBuild", ["prepare"]);
        pipeline.addStage("build", ["build"]);
        pipeline.addStage("afterBuild", ["verify"]);
        pipeline.addStage("beforeRun", ["prepare"]);
        pipeline.addStage("run", ["run"]);
        pipeline.addStage("afterRun", ["report"]);
        pipeline.addStage("beforePublish", ["prepare"]);
        pipeline.addStage("publish", ["publish"]);
        pipeline.addStage("afterPublish", ["report"]);
        pipeline.addStage("beforeStop", ["cleanup"]);
        pipeline.addStage("stop", ["stop"]);
        pipeline.addStage("afterStop", ["report"]);
        return pipeline;
    };
    return RuntimePipeline;
}());
exports.RuntimePipeline = RuntimePipeline;
