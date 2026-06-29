"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseFramework = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var BaseFramework = /** @class */ (function () {
    function BaseFramework() {
    }
    BaseFramework.prototype.install = function (projectRoot) {
        var frameworksDir = node_path_1.default.join(projectRoot, "frameworks");
        if (node_fs_1.default.existsSync(node_path_1.default.join(frameworksDir, this.id))) {
            throw new Error("Framework already installed: ".concat(this.id));
        }
        node_fs_1.default.mkdirSync(node_path_1.default.join(frameworksDir, this.id), { recursive: true });
        node_fs_1.default.writeFileSync(node_path_1.default.join(frameworksDir, this.id, "FRAMEWORK.md"), "# ".concat(this.name, "\n\n").concat(this.description, "\n"), "utf8");
    };
    BaseFramework.prototype.validate = function (projectRoot) {
        return node_fs_1.default.existsSync(node_path_1.default.join(projectRoot, "frameworks", this.id));
    };
    BaseFramework.prototype.postInstall = function (projectRoot) {
        var _a;
        var manifestPath = node_path_1.default.join(projectRoot, "hongmeng.json");
        if (!node_fs_1.default.existsSync(manifestPath)) {
            return;
        }
        var current = JSON.parse(node_fs_1.default.readFileSync(manifestPath, "utf8"));
        current.framework = this.id;
        current.modules = (_a = current.modules) !== null && _a !== void 0 ? _a : [];
        for (var _i = 0, _b = this.modules; _i < _b.length; _i++) {
            var moduleId = _b[_i];
            if (!current.modules.includes(moduleId)) {
                current.modules.push(moduleId);
            }
        }
        node_fs_1.default.writeFileSync(manifestPath, JSON.stringify(current, null, 2), "utf8");
    };
    return BaseFramework;
}());
exports.BaseFramework = BaseFramework;
