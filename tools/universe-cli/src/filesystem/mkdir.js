"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mkdir = mkdir;
var node_fs_1 = require("node:fs");
function mkdir(dir) {
    console.log("MKDIR ->", dir);
    node_fs_1.default.mkdirSync(dir, {
        recursive: true
    });
}
