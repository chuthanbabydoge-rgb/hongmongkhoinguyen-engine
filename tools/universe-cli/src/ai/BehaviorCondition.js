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
exports.BehaviorCondition = void 0;
var BehaviorLeaf_js_1 = require("./BehaviorLeaf.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorCondition = /** @class */ (function (_super) {
    __extends(BehaviorCondition, _super);
    function BehaviorCondition(id, name, condition) {
        var _this = _super.call(this, id, name, BehaviorNode_js_1.NodeType.Condition) || this;
        _this.condition = condition;
        return _this;
    }
    BehaviorCondition.prototype.setCondition = function (condition) {
        this.condition = condition;
    };
    BehaviorCondition.prototype.getCondition = function () {
        return this.condition;
    };
    BehaviorCondition.prototype.execute = function (agent, deltaTime) {
        return this.condition(agent) ? BehaviorNode_js_1.NodeStatus.Success : BehaviorNode_js_1.NodeStatus.Failure;
    };
    BehaviorCondition.prototype.createClone = function () {
        return new BehaviorCondition(this.id, this.name, this.condition);
    };
    return BehaviorCondition;
}(BehaviorLeaf_js_1.BehaviorLeaf));
exports.BehaviorCondition = BehaviorCondition;
