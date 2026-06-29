"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Workspace = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var Workspace = /** @class */ (function () {
    function Workspace(root, manifest) {
        this.root = root;
        this.manifest = manifest;
    }
    Object.defineProperty(Workspace.prototype, "manifestPath", {
        get: function () {
            return node_path_1.default.join(this.root, "hongmeng.workspace.json");
        },
        enumerable: false,
        configurable: true
    });
    Workspace.prototype.save = function () {
        node_fs_1.default.writeFileSync(this.manifestPath, JSON.stringify(this.manifest, null, 2), "utf8");
    };
    return Workspace;
}());
exports.Workspace = Workspace;
