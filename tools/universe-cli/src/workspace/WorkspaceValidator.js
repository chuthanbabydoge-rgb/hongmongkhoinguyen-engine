"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceValidator = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var FrameworkManager_js_1 = require("../frameworks/FrameworkManager.js");
var ModuleManager_js_1 = require("../modules/ModuleManager.js");
var REQUIRED_DIRECTORIES = [
    "apps",
    "services",
    "packages",
    "plugins",
    "assets",
    "configs",
    "scripts",
    "docs",
    "tools"
];
var WorkspaceValidator = /** @class */ (function () {
    function WorkspaceValidator() {
    }
    WorkspaceValidator.prototype.validate = function (workspace) {
        return __awaiter(this, void 0, void 0, function () {
            var errors, warnings, root, manifest, frameworkManager, moduleManager, _i, _a, moduleId, pluginRoot, _b, _c, pluginName, pluginPath;
            var _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        errors = [];
                        warnings = [];
                        root = workspace.root;
                        if (!node_fs_1.default.existsSync(root) || !node_fs_1.default.statSync(root).isDirectory()) {
                            errors.push("Workspace root does not exist: ".concat(root));
                            return [2 /*return*/, { valid: false, errors: errors, warnings: warnings }];
                        }
                        REQUIRED_DIRECTORIES.forEach(function (directory) {
                            var directoryPath = node_path_1.default.join(root, directory);
                            if (!node_fs_1.default.existsSync(directoryPath) || !node_fs_1.default.statSync(directoryPath).isDirectory()) {
                                errors.push("Missing workspace directory: ".concat(directory));
                            }
                        });
                        manifest = workspace.manifest;
                        if (!manifest.name || typeof manifest.name !== "string") {
                            errors.push("Workspace manifest missing required property: name");
                        }
                        if (manifest.engine !== "HongMongKhoiNguyen Engine") {
                            errors.push("Workspace manifest engine must be HongMongKhoiNguyen Engine");
                        }
                        if (!manifest.version || typeof manifest.version !== "string") {
                            errors.push("Workspace manifest missing required property: version");
                        }
                        if (!Array.isArray(manifest.apps)) {
                            errors.push("Workspace manifest property apps must be an array");
                        }
                        if (!Array.isArray(manifest.services)) {
                            errors.push("Workspace manifest property services must be an array");
                        }
                        if (!Array.isArray(manifest.packages)) {
                            errors.push("Workspace manifest property packages must be an array");
                        }
                        if (!Array.isArray(manifest.plugins)) {
                            errors.push("Workspace manifest property plugins must be an array");
                        }
                        if (!manifest.framework) return [3 /*break*/, 2];
                        return [4 /*yield*/, FrameworkManager_js_1.FrameworkManager.create()];
                    case 1:
                        frameworkManager = _f.sent();
                        if (!frameworkManager.info(manifest.framework)) {
                            errors.push("Framework not found: ".concat(manifest.framework));
                        }
                        _f.label = 2;
                    case 2: return [4 /*yield*/, ModuleManager_js_1.ModuleManager.create()];
                    case 3:
                        moduleManager = _f.sent();
                        for (_i = 0, _a = (_d = manifest.modules) !== null && _d !== void 0 ? _d : []; _i < _a.length; _i++) {
                            moduleId = _a[_i];
                            if (!moduleManager.info(moduleId)) {
                                errors.push("Module not found: ".concat(moduleId));
                            }
                        }
                        pluginRoot = node_path_1.default.join(root, "plugins");
                        for (_b = 0, _c = (_e = manifest.plugins) !== null && _e !== void 0 ? _e : []; _b < _c.length; _b++) {
                            pluginName = _c[_b];
                            pluginPath = node_path_1.default.join(pluginRoot, pluginName);
                            if (!node_fs_1.default.existsSync(pluginPath) || !node_fs_1.default.statSync(pluginPath).isDirectory()) {
                                errors.push("Plugin not found: ".concat(pluginName));
                            }
                        }
                        return [2 /*return*/, {
                                valid: errors.length === 0,
                                errors: errors,
                                warnings: warnings
                            }];
                }
            });
        });
    };
    return WorkspaceValidator;
}());
exports.WorkspaceValidator = WorkspaceValidator;
