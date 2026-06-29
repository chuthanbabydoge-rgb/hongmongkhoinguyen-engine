"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.statusCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../registry/index.js");
exports.statusCommand = new commander_1.Command("status")
    .description("Show Hồng Mông Khởi Nguyên registry status")
    .action(function () {
    var status = index_js_1.hongMongKhoiNguyenRegistry.getStatus();
    console.log("Hồng Mông Khởi Nguyên Registry Status:");
    console.log("- Plugin root: ".concat(status.pluginRoot));
    console.log("- Total plugins: ".concat(status.pluginCount));
    console.log("- Valid plugins: ".concat(status.validPlugins));
    console.log("- Invalid plugins: ".concat(status.invalidPlugins));
});
