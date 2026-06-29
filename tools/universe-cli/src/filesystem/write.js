"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.write = write;
var node_fs_1 = require("node:fs");
function write(file, content) {
    console.log("WRITE ->", file);
    try {
        node_fs_1.default.writeFileSync(file, content, "utf8");
    }
    catch (err) {
        console.error(err);
    }
}
