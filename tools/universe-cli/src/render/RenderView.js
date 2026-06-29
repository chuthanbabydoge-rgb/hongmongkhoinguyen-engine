"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderViewManager = void 0;
var RenderViewManager = /** @class */ (function () {
    function RenderViewManager() {
        this.views = new Map();
    }
    RenderViewManager.prototype.createView = function (id, viewport, clear) {
        var view = {
            id: id,
            viewport: viewport,
            scissor: __assign({}, viewport),
            clear: clear
        };
        this.views.set(id, view);
        return view;
    };
    RenderViewManager.prototype.getView = function (id) {
        return this.views.get(id);
    };
    RenderViewManager.prototype.removeView = function (id) {
        return this.views.delete(id);
    };
    RenderViewManager.prototype.listViews = function () {
        return Array.from(this.views.values());
    };
    return RenderViewManager;
}());
exports.RenderViewManager = RenderViewManager;
