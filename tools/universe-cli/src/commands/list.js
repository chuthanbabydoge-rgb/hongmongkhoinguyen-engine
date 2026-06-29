"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../registry/index.js");
exports.listCommand = new commander_1.Command("list")
    .description("List registered Hồng Mông Khởi Nguyên plugins")
    .action(function () {
    var plugins = index_js_1.hongMongKhoiNguyenRegistry.listPlugins();
    if (plugins.length === 0) {
        console.log("No plugins found.");
        return;
    }
    console.log("Detected plugins:");
    plugins.forEach(function (plugin) {
        var status = plugin.valid ? "VALID" : "INVALID";
        var reason = plugin.reason ? " - ".concat(plugin.reason) : "";
        console.log("- ".concat(plugin.name, " [").concat(status, "]").concat(reason));
    });
});
