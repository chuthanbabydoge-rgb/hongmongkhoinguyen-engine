"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChannelType = void 0;
var ChannelType;
(function (ChannelType) {
    ChannelType["Reliable"] = "reliable";
    ChannelType["Unreliable"] = "unreliable";
    ChannelType["ReliableOrdered"] = "reliable-ordered";
    ChannelType["ReliableSequenced"] = "reliable-sequenced";
    ChannelType["Voice"] = "voice";
    ChannelType["File"] = "file";
    ChannelType["Custom"] = "custom";
})(ChannelType || (exports.ChannelType = ChannelType = {}));
