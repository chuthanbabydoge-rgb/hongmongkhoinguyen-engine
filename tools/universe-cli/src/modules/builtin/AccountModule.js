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
var BaseModule_js_1 = require("../BaseModule.js");
var AccountModule = /** @class */ (function (_super) {
    __extends(AccountModule, _super);
    function AccountModule() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "account";
        _this.name = "Account";
        _this.description = "Handles user accounts and profile data.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.dependencies = [];
        _this.tags = ["account", "user", "profile"];
        _this.category = "core";
        return _this;
    }
    return AccountModule;
}(BaseModule_js_1.BaseModule));
exports.default = AccountModule;
