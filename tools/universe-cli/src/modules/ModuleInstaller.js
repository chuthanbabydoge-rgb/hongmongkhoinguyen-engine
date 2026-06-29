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
exports.ModuleInstaller = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var events_1 = require("events");
var ModuleInstaller = /** @class */ (function (_super) {
    __extends(ModuleInstaller, _super);
    function ModuleInstaller(registry) {
        var _this = _super.call(this) || this;
        _this.registry = registry;
        _this.state = "loaded";
        return _this;
    }
    ModuleInstaller.prototype.install = function (moduleId, projectRoot) {
        var module = this.registry.find(moduleId);
        if (!module) {
            throw new Error("Module not found: ".concat(moduleId));
        }
        var installed = this.installedModules(projectRoot);
        if (installed.has(moduleId)) {
            throw new Error("Module already installed: ".concat(moduleId));
        }
        this.ensureDependencies(module, projectRoot, installed);
        module.install(projectRoot);
        module.postInstall(projectRoot);
    };
    ModuleInstaller.prototype.uninstall = function (moduleId, projectRoot) {
        var installed = this.installedModules(projectRoot);
        if (!installed.has(moduleId)) {
            throw new Error("Module not installed: ".concat(moduleId));
        }
        var dependents = this.findDependents(moduleId, projectRoot);
        if (dependents.length > 0) {
            throw new Error("Cannot remove module ".concat(moduleId, "; dependent modules installed: ").concat(dependents.join(", ")));
        }
        var module = this.registry.find(moduleId);
        if (!module) {
            throw new Error("Module not found: ".concat(moduleId));
        }
        module.uninstall(projectRoot);
        this.removeFromManifest(moduleId, projectRoot);
    };
    ModuleInstaller.prototype.isInstalled = function (moduleId, projectRoot) {
        return this.installedModules(projectRoot).has(moduleId);
    };
    ModuleInstaller.prototype.list = function (projectRoot) {
        return Array.from(this.installedModules(projectRoot).values());
    };
    ModuleInstaller.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    ModuleInstaller.prototype.load = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    ModuleInstaller.prototype.start = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    ModuleInstaller.prototype.stop = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    ModuleInstaller.prototype.restart = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    ModuleInstaller.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    ModuleInstaller.prototype.status = function () {
        return { state: "loaded" };
    };
    ModuleInstaller.prototype.info = function (moduleId) {
        return this.registry.find(moduleId);
    };
    ModuleInstaller.prototype.ensureDependencies = function (module, projectRoot, installed) {
        var _this = this;
        var visited = new Set();
        var stack = [];
        var resolve = function (current) {
            if (stack.includes(current)) {
                throw new Error("Dependency cycle detected: ".concat(stack.join(" -> "), " -> ").concat(current));
            }
            if (visited.has(current)) {
                return;
            }
            visited.add(current);
            stack.push(current);
            var target = _this.registry.find(current);
            if (!target) {
                throw new Error("Dependency not found: ".concat(current));
            }
            for (var _i = 0, _a = target.dependencies; _i < _a.length; _i++) {
                var dependency = _a[_i];
                if (!installed.has(dependency)) {
                    resolve(dependency);
                    var dependencyModule = _this.registry.find(dependency);
                    if (!dependencyModule) {
                        throw new Error("Dependency not found: ".concat(dependency));
                    }
                    dependencyModule.install(projectRoot);
                    dependencyModule.postInstall(projectRoot);
                    installed.add(dependency);
                }
            }
            stack.pop();
        };
        resolve(module.id);
    };
    ModuleInstaller.prototype.installedModules = function (projectRoot) {
        var _a;
        var manifest = this.projectManifest(projectRoot);
        return new Set(((_a = manifest.modules) !== null && _a !== void 0 ? _a : []));
    };
    ModuleInstaller.prototype.projectManifest = function (projectRoot) {
        var manifestPath = this.getManifestPath(projectRoot);
        if (!node_fs_1.default.existsSync(manifestPath)) {
            return { modules: [] };
        }
        return JSON.parse(node_fs_1.default.readFileSync(manifestPath, "utf8"));
    };
    ModuleInstaller.prototype.getManifestPath = function (projectRoot) {
        var workspaceManifest = node_path_1.default.join(projectRoot, "hongmeng.workspace.json");
        var projectManifest = node_path_1.default.join(projectRoot, "hongmeng.json");
        if (node_fs_1.default.existsSync(workspaceManifest)) {
            return workspaceManifest;
        }
        return projectManifest;
    };
    ModuleInstaller.prototype.removeFromManifest = function (moduleId, projectRoot) {
        var _a;
        var manifestPath = node_path_1.default.join(projectRoot, "hongmeng.json");
        if (!node_fs_1.default.existsSync(manifestPath)) {
            return;
        }
        var manifest = JSON.parse(node_fs_1.default.readFileSync(manifestPath, "utf8"));
        manifest.modules = ((_a = manifest.modules) !== null && _a !== void 0 ? _a : []).filter(function (id) { return id !== moduleId; });
        node_fs_1.default.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");
    };
    ModuleInstaller.prototype.findDependents = function (moduleId, projectRoot) {
        var _this = this;
        var installed = this.installedModules(projectRoot);
        return Array.from(installed).filter(function (installedId) {
            var _a;
            var module = _this.registry.find(installedId);
            return (_a = module === null || module === void 0 ? void 0 : module.dependencies.includes(moduleId)) !== null && _a !== void 0 ? _a : false;
        });
    };
    return ModuleInstaller;
}(events_1.EventEmitter));
exports.ModuleInstaller = ModuleInstaller;
