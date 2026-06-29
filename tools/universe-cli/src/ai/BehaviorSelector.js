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
exports.BehaviorSelector = void 0;
var BehaviorComposite_js_1 = require("./BehaviorComposite.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorSelector = /** @class */ (function (_super) {
    __extends(BehaviorSelector, _super);
    function BehaviorSelector(id, name) {
        return _super.call(this, id, name, BehaviorNode_js_1.NodeType.Selector) || this;
    }
    BehaviorSelector.prototype.execute = function (agent, deltaTime) {
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            var status_1 = child.tick(agent, deltaTime);
            if (status_1 !== BehaviorNode_js_1.NodeStatus.Failure) {
                return status_1;
            }
        }
        return BehaviorNode_js_1.NodeStatus.Failure;
    };
    BehaviorSelector.prototype.createClone = function () {
        return new BehaviorSelector(this.id, this.name);
    };
    return BehaviorSelector;
}(BehaviorComposite_js_1.BehaviorComposite));
exports.BehaviorSelector = BehaviorSelector;
