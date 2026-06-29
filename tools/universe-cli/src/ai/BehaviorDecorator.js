"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorDecorator = void 0;
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorDecorator = /** @class */ (function (_super) {
    __extends(BehaviorDecorator, _super);
    function BehaviorDecorator(id, name, type) {
        var _this = _super.call(this, id, name, type) || this;
        _this.child = null;
        return _this;
    }
    BehaviorDecorator.prototype.setChild = function (child) {
        this.child = child;
        child.setParent(this);
    };
    BehaviorDecorator.prototype.getChild = function () {
        return this.child;
    };
    BehaviorDecorator.prototype.tick = function (agent, deltaTime) {
        if (!this.enabled) {
            return BehaviorNode_js_1.NodeStatus.Failure;
        }
        if (!this.child) {
            return BehaviorNode_js_1.NodeStatus.Failure;
        }
        return this.decorate(agent, deltaTime);
    };
    return BehaviorDecorator;
}(BehaviorNode_js_1.BehaviorNode));
exports.BehaviorDecorator = BehaviorDecorator;
