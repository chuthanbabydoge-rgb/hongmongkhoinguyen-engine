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
exports.BehaviorAction = void 0;
var BehaviorLeaf_js_1 = require("./BehaviorLeaf.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorAction = /** @class */ (function (_super) {
    __extends(BehaviorAction, _super);
    function BehaviorAction(id, name, action) {
        var _this = _super.call(this, id, name, BehaviorNode_js_1.NodeType.Action) || this;
        _this.action = action;
        return _this;
    }
    BehaviorAction.prototype.setAction = function (action) {
        this.action = action;
    };
    BehaviorAction.prototype.getAction = function () {
        return this.action;
    };
    BehaviorAction.prototype.execute = function (agent, deltaTime) {
        return this.action(agent, deltaTime);
    };
    BehaviorAction.prototype.createClone = function () {
        return new BehaviorAction(this.id, this.name, this.action);
    };
    return BehaviorAction;
}(BehaviorLeaf_js_1.BehaviorLeaf));
exports.BehaviorAction = BehaviorAction;
