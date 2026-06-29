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
exports.Transport = void 0;
var events_1 = require("events");
var Transport = /** @class */ (function (_super) {
    __extends(Transport, _super);
    function Transport() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.connected = false;
        _this.listening = false;
        return _this;
    }
    Transport.prototype.isConnected = function () {
        return this.connected;
    };
    Transport.prototype.isListening = function () {
        return this.listening;
    };
    return Transport;
}(events_1.EventEmitter));
exports.Transport = Transport;
