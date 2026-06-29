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
exports.BaseLifecycle = void 0;
var events_1 = require("events");
var BaseLifecycle = /** @class */ (function (_super) {
    __extends(BaseLifecycle, _super);
    function BaseLifecycle() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = "created";
        return _this;
    }
    BaseLifecycle.prototype.status = function () {
        return {
            state: this.state,
            lastError: this.lastError
        };
    };
    BaseLifecycle.prototype.setState = function (newState) {
        this.state = newState;
    };
    BaseLifecycle.prototype.setError = function (error) {
        this.lastError = error;
    };
    return BaseLifecycle;
}(events_1.EventEmitter));
exports.BaseLifecycle = BaseLifecycle;
