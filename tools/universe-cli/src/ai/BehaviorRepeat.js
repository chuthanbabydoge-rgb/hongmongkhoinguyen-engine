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
exports.BehaviorRepeat = void 0;
var BehaviorDecorator_js_1 = require("./BehaviorDecorator.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorRepeat = /** @class */ (function (_super) {
    __extends(BehaviorRepeat, _super);
    function BehaviorRepeat(id, name, repeatCount) {
        if (repeatCount === void 0) { repeatCount = -1; }
        var _this = _super.call(this, id, name, BehaviorNode_js_1.NodeType.Repeat) || this;
        _this.repeatCount = repeatCount;
        _this.currentCount = 0;
        return _this;
    }
    BehaviorRepeat.prototype.setRepeatCount = function (count) {
        this.repeatCount = count;
    };
    BehaviorRepeat.prototype.getRepeatCount = function () {
        return this.repeatCount;
    };
    BehaviorRepeat.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this.currentCount = 0;
    };
    BehaviorRepeat.prototype.decorate = function (agent, deltaTime) {
        if (!this.child) {
            return BehaviorNode_js_1.NodeStatus.Failure;
        }
        while (this.repeatCount === -1 || this.currentCount < this.repeatCount) {
            var status_1 = this.child.tick(agent, deltaTime);
            this.currentCount++;
            if (status_1 === BehaviorNode_js_1.NodeStatus.Running) {
                return BehaviorNode_js_1.NodeStatus.Running;
            }
            if (status_1 === BehaviorNode_js_1.NodeStatus.Failure && this.repeatCount !== -1) {
                return BehaviorNode_js_1.NodeStatus.Failure;
            }
        }
        this.currentCount = 0;
        return BehaviorNode_js_1.NodeStatus.Success;
    };
    BehaviorRepeat.prototype.createClone = function () {
        var clone = new BehaviorRepeat(this.id, this.name, this.repeatCount);
        clone.child = this.child ? this.child.clone() : null;
        if (clone.child) {
            clone.child.setParent(clone);
        }
        return clone;
    };
    return BehaviorRepeat;
}(BehaviorDecorator_js_1.BehaviorDecorator));
exports.BehaviorRepeat = BehaviorRepeat;
