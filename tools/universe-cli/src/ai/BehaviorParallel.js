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
exports.BehaviorParallel = exports.ParallelPolicy = void 0;
var BehaviorComposite_js_1 = require("./BehaviorComposite.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var ParallelPolicy;
(function (ParallelPolicy) {
    ParallelPolicy["RequireAll"] = "require_all";
    ParallelPolicy["RequireOne"] = "require_one";
    ParallelPolicy["SucceedOnAll"] = "succeed_on_all";
    ParallelPolicy["SucceedOnOne"] = "succeed_on_one";
})(ParallelPolicy || (exports.ParallelPolicy = ParallelPolicy = {}));
var BehaviorParallel = /** @class */ (function (_super) {
    __extends(BehaviorParallel, _super);
    function BehaviorParallel(id, name, policy) {
        if (policy === void 0) { policy = ParallelPolicy.RequireAll; }
        var _this = _super.call(this, id, name, BehaviorNode_js_1.NodeType.Parallel) || this;
        _this.policy = policy;
        return _this;
    }
    BehaviorParallel.prototype.setPolicy = function (policy) {
        this.policy = policy;
    };
    BehaviorParallel.prototype.getPolicy = function () {
        return this.policy;
    };
    BehaviorParallel.prototype.execute = function (agent, deltaTime) {
        var successCount = 0;
        var failureCount = 0;
        var runningCount = 0;
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            var status_1 = child.tick(agent, deltaTime);
            if (status_1 === BehaviorNode_js_1.NodeStatus.Success) {
                successCount++;
            }
            else if (status_1 === BehaviorNode_js_1.NodeStatus.Failure) {
                failureCount++;
            }
            else {
                runningCount++;
            }
        }
        switch (this.policy) {
            case ParallelPolicy.RequireAll:
                if (failureCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Failure;
                if (runningCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Running;
                return BehaviorNode_js_1.NodeStatus.Success;
            case ParallelPolicy.RequireOne:
                if (successCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Success;
                if (runningCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Running;
                return BehaviorNode_js_1.NodeStatus.Failure;
            case ParallelPolicy.SucceedOnAll:
                if (runningCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Running;
                return failureCount === 0 ? BehaviorNode_js_1.NodeStatus.Success : BehaviorNode_js_1.NodeStatus.Failure;
            case ParallelPolicy.SucceedOnOne:
                if (successCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Success;
                if (runningCount > 0)
                    return BehaviorNode_js_1.NodeStatus.Running;
                return BehaviorNode_js_1.NodeStatus.Failure;
            default:
                return BehaviorNode_js_1.NodeStatus.Failure;
        }
    };
    BehaviorParallel.prototype.createClone = function () {
        var clone = new BehaviorParallel(this.id, this.name, this.policy);
        return clone;
    };
    return BehaviorParallel;
}(BehaviorComposite_js_1.BehaviorComposite));
exports.BehaviorParallel = BehaviorParallel;
