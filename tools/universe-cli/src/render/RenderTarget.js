"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderTargetManager = void 0;
var RenderTargetManager = /** @class */ (function () {
    function RenderTargetManager() {
        this.targets = new Map();
    }
    RenderTargetManager.prototype.createTarget = function (id, width, height, format) {
        var target = {
            id: id,
            width: width,
            height: height,
            format: format,
            colorAttachments: [],
            depthAttachment: undefined
        };
        this.targets.set(id, target);
        return target;
    };
    RenderTargetManager.prototype.getTarget = function (id) {
        return this.targets.get(id);
    };
    RenderTargetManager.prototype.removeTarget = function (id) {
        return this.targets.delete(id);
    };
    RenderTargetManager.prototype.listTargets = function () {
        return Array.from(this.targets.values());
    };
    return RenderTargetManager;
}());
exports.RenderTargetManager = RenderTargetManager;
