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
exports.BehaviorUntilFailure = void 0;
var BehaviorDecorator_js_1 = require("./BehaviorDecorator.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorUntilFailure = /** @class */ (function (_super) {
    __extends(BehaviorUntilFailure, _super);
    function BehaviorUntilFailure(id, name, maxAttempts) {
        if (maxAttempts === void 0) { maxAttempts = -1; }
        var _this = _super.call(this, id, name, BehaviorNode_js_1.NodeType.UntilFailure) || this;
        _this.maxAttempts = maxAttempts;
        _this.currentAttempt = 0;
        return _this;
    }
    BehaviorUntilFailure.prototype.setMaxAttempts = function (attempts) {
        this.maxAttempts = attempts;
    };
    BehaviorUntilFailure.prototype.getMaxAttempts = function () {
        return this.maxAttempts;
    };
    BehaviorUntilFailure.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this.currentAttempt = 0;
    };
    BehaviorUntilFailure.prototype.decorate = function (agent, deltaTime) {
        if (!this.child) {
            return BehaviorNode_js_1.NodeStatus.Failure;
        }
        while (this.maxAttempts === -1 || this.currentAttempt < this.maxAttempts) {
            var status_1 = this.child.tick(agent, deltaTime);
            this.currentAttempt++;
            if (status_1 === BehaviorNode_js_1.NodeStatus.Failure) {
                this.currentAttempt = 0;
                return BehaviorNode_js_1.NodeStatus.Success;
            }
            if (status_1 === BehaviorNode_js_1.NodeStatus.Running) {
                return BehaviorNode_js_1.NodeStatus.Running;
            }
        }
        this.currentAttempt = 0;
        return BehaviorNode_js_1.NodeStatus.Failure;
    };
    BehaviorUntilFailure.prototype.createClone = function () {
        var clone = new BehaviorUntilFailure(this.id, this.name, this.maxAttempts);
        clone.child = this.child ? this.child.clone() : null;
        if (clone.child) {
            clone.child.setParent(clone);
        }
        return clone;
    };
    return BehaviorUntilFailure;
}(BehaviorDecorator_js_1.BehaviorDecorator));
exports.BehaviorUntilFailure = BehaviorUntilFailure;
