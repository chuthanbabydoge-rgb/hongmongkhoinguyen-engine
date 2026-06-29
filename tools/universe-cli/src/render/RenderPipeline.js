"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderPipeline = void 0;
var RenderPipeline = /** @class */ (function () {
    function RenderPipeline() {
        this.passes = new Map();
        this.enabled = true;
    }
    RenderPipeline.prototype.registerPass = function (pass) {
        this.passes.set(pass.id, pass);
    };
    RenderPipeline.prototype.removePass = function (passId) {
        return this.passes.delete(passId);
    };
    RenderPipeline.prototype.execute = function () {
        if (!this.enabled)
            return;
        var sortedPasses = this.getSortedPasses();
        for (var _i = 0, sortedPasses_1 = sortedPasses; _i < sortedPasses_1.length; _i++) {
            var pass = sortedPasses_1[_i];
            if (pass.enabled) {
                pass.setup();
                pass.execute();
                pass.cleanup();
            }
        }
    };
    RenderPipeline.prototype.clear = function () {
        this.passes.clear();
    };
    RenderPipeline.prototype.enable = function () {
        this.enabled = true;
    };
    RenderPipeline.prototype.disable = function () {
        this.enabled = false;
    };
    RenderPipeline.prototype.list = function () {
        return Array.from(this.passes.values());
    };
    RenderPipeline.prototype.getPass = function (passId) {
        return this.passes.get(passId);
    };
    RenderPipeline.prototype.getSortedPasses = function () {
        return Array.from(this.passes.values()).sort(function (a, b) { return b.priority - a.priority; });
    };
    return RenderPipeline;
}());
exports.RenderPipeline = RenderPipeline;
