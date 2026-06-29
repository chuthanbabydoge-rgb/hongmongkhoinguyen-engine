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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceManager = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var events_1 = require("events");
var WorkspaceGenerator_js_1 = require("./WorkspaceGenerator.js");
var WorkspaceLoader_js_1 = require("./WorkspaceLoader.js");
var WorkspaceRegistry_js_1 = require("./WorkspaceRegistry.js");
var WorkspaceValidator_js_1 = require("./WorkspaceValidator.js");
var FrameworkManager_js_1 = require("../frameworks/FrameworkManager.js");
var EventManager_js_1 = require("../events/EventManager.js");
var EventTypes_js_1 = require("../events/EventTypes.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var WorkspaceManager = /** @class */ (function (_super) {
    __extends(WorkspaceManager, _super);
    function WorkspaceManager() {
        var _this = _super.call(this) || this;
        _this.state = "created";
        _this.generator = new WorkspaceGenerator_js_1.WorkspaceGenerator();
        _this.registry = new WorkspaceRegistry_js_1.WorkspaceRegistry();
        _this.validator = new WorkspaceValidator_js_1.WorkspaceValidator();
        return _this;
    }
    WorkspaceManager.create = function (container) {
        return __awaiter(this, void 0, void 0, function () {
            var manager, configManager;
            return __generator(this, function (_a) {
                manager = new WorkspaceManager();
                if (container) {
                    manager.container = container;
                }
                configManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
                configManager.load({ scope: "workspace", root: process.cwd() });
                return [2 /*return*/, manager];
            });
        });
    };
    WorkspaceManager.prototype.init = function (workspaceRoot, name, frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var workspace, frameworkManager, framework;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        workspace = this.generator.generate(workspaceRoot, name, frameworkId);
                        this.registry.register(workspace);
                        if (!frameworkId) return [3 /*break*/, 2];
                        return [4 /*yield*/, FrameworkManager_js_1.FrameworkManager.create()];
                    case 1:
                        frameworkManager = _b.sent();
                        frameworkManager.install(frameworkId, workspaceRoot);
                        workspace.manifest.framework = frameworkId;
                        framework = frameworkManager.info(frameworkId);
                        if (framework) {
                            workspace.manifest.modules = Array.from(new Set(__spreadArray(__spreadArray([], ((_a = workspace.manifest.modules) !== null && _a !== void 0 ? _a : []), true), framework.modules, true)));
                            workspace.save();
                        }
                        _b.label = 2;
                    case 2: return [2 /*return*/, workspace];
                }
            });
        });
    };
    WorkspaceManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    WorkspaceManager.prototype.load = function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return __awaiter(this, void 0, void 0, function () {
            var workspaceRoot;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        workspaceRoot = typeof args[0] === "string" ? args[0] : process.cwd();
                        return [4 /*yield*/, this.loadWorkspace(workspaceRoot)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    WorkspaceManager.prototype.start = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    WorkspaceManager.prototype.stop = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    WorkspaceManager.prototype.restart = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    WorkspaceManager.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                EventManager_js_1.EventManager.getInstance().emit(EventTypes_js_1.EventTypes.WorkspaceDestroyed, {}, "WorkspaceManager");
                this.state = "destroyed";
                return [2 /*return*/];
            });
        });
    };
    WorkspaceManager.prototype.status = function () {
        return { state: "loaded" };
    };
    WorkspaceManager.prototype.loadWorkspace = function (workspaceRoot) {
        return __awaiter(this, void 0, void 0, function () {
            var loader, workspace;
            return __generator(this, function (_a) {
                loader = new WorkspaceLoader_js_1.WorkspaceLoader([workspaceRoot]);
                workspace = loader.load(workspaceRoot);
                this.registry.register(workspace);
                EventManager_js_1.EventManager.getInstance().emit(EventTypes_js_1.EventTypes.WorkspaceLoaded, { name: workspace.manifest.name, root: workspaceRoot }, "WorkspaceManager");
                return [2 /*return*/, workspace];
            });
        });
    };
    WorkspaceManager.prototype.info = function (workspaceRoot) {
        var workspace = this.registry.find(workspaceRoot);
        if (!workspace) {
            throw new Error("Workspace not loaded: ".concat(workspaceRoot));
        }
        return workspace;
    };
    WorkspaceManager.prototype.validate = function (workspaceRoot) {
        return __awaiter(this, void 0, void 0, function () {
            var workspace, _a;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!((_b = this.registry.find(workspaceRoot)) !== null && _b !== void 0)) return [3 /*break*/, 1];
                        _a = _b;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, this.loadWorkspace(workspaceRoot)];
                    case 2:
                        _a = (_c.sent());
                        _c.label = 3;
                    case 3:
                        workspace = _a;
                        return [2 /*return*/, this.validator.validate(workspace)];
                }
            });
        });
    };
    WorkspaceManager.prototype.clean = function (workspaceRoot) {
        return __awaiter(this, void 0, void 0, function () {
            var workspace, _a, root, actualEntries;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!((_b = this.registry.find(workspaceRoot)) !== null && _b !== void 0)) return [3 /*break*/, 1];
                        _a = _b;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, this.loadWorkspace(workspaceRoot)];
                    case 2:
                        _a = (_c.sent());
                        _c.label = 3;
                    case 3:
                        workspace = _a;
                        root = workspace.root;
                        actualEntries = {
                            apps: this.collectChildren(root, "apps"),
                            services: this.collectChildren(root, "services"),
                            packages: this.collectChildren(root, "packages"),
                            plugins: this.collectChildren(root, "plugins")
                        };
                        workspace.manifest.apps = actualEntries.apps;
                        workspace.manifest.services = actualEntries.services;
                        workspace.manifest.packages = actualEntries.packages;
                        workspace.manifest.plugins = actualEntries.plugins;
                        workspace.save();
                        return [2 /*return*/];
                }
            });
        });
    };
    WorkspaceManager.prototype.doctor = function (workspaceRoot) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.validate(workspaceRoot)];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    WorkspaceManager.prototype.createProject = function (workspaceRoot_1, projectName_1) {
        return __awaiter(this, arguments, void 0, function (workspaceRoot, projectName, kind) {
            var workspace, _a, validKinds, projectPath;
            var _b, _c;
            if (kind === void 0) { kind = "apps"; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!((_b = this.registry.find(workspaceRoot)) !== null && _b !== void 0)) return [3 /*break*/, 1];
                        _a = _b;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, this.loadWorkspace(workspaceRoot)];
                    case 2:
                        _a = (_d.sent());
                        _d.label = 3;
                    case 3:
                        workspace = _a;
                        validKinds = ["apps", "services", "packages", "plugins"];
                        if (!validKinds.includes(kind)) {
                            throw new Error("Invalid project kind: ".concat(kind, ". Use one of ").concat(validKinds.join(", ")));
                        }
                        projectPath = node_path_1.default.join(workspace.root, kind, projectName);
                        if (node_fs_1.default.existsSync(projectPath)) {
                            throw new Error("Project already exists: ".concat(projectPath));
                        }
                        node_fs_1.default.mkdirSync(projectPath, { recursive: true });
                        node_fs_1.default.writeFileSync(node_path_1.default.join(projectPath, "README.md"), "# ".concat(projectName, "\n\nGenerated ").concat(kind, " project."), "utf8");
                        workspace.manifest[kind] = Array.from(new Set(__spreadArray(__spreadArray([], ((_c = workspace.manifest[kind]) !== null && _c !== void 0 ? _c : []), true), [projectName], false)));
                        workspace.save();
                        return [2 /*return*/];
                }
            });
        });
    };
    WorkspaceManager.prototype.listProjects = function (workspaceRoot) {
        return __awaiter(this, void 0, void 0, function () {
            var workspace, _a;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!((_b = this.registry.find(workspaceRoot)) !== null && _b !== void 0)) return [3 /*break*/, 1];
                        _a = _b;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, this.loadWorkspace(workspaceRoot)];
                    case 2:
                        _a = (_c.sent());
                        _c.label = 3;
                    case 3:
                        workspace = _a;
                        return [2 /*return*/, {
                                apps: workspace.manifest.apps,
                                services: workspace.manifest.services,
                                packages: workspace.manifest.packages,
                                plugins: workspace.manifest.plugins
                            }];
                }
            });
        });
    };
    WorkspaceManager.prototype.projectInfo = function (workspaceRoot, projectName) {
        return __awaiter(this, void 0, void 0, function () {
            var workspace, _a, groups, _i, groups_1, group;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!((_b = this.registry.find(workspaceRoot)) !== null && _b !== void 0)) return [3 /*break*/, 1];
                        _a = _b;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, this.loadWorkspace(workspaceRoot)];
                    case 2:
                        _a = (_c.sent());
                        _c.label = 3;
                    case 3:
                        workspace = _a;
                        groups = ["apps", "services", "packages", "plugins"];
                        for (_i = 0, groups_1 = groups; _i < groups_1.length; _i++) {
                            group = groups_1[_i];
                            if (workspace.manifest[group].includes(projectName)) {
                                return [2 /*return*/, {
                                        name: projectName,
                                        kind: group,
                                        path: node_path_1.default.join(workspace.root, group, projectName)
                                    }];
                            }
                        }
                        throw new Error("Project not found: ".concat(projectName));
                }
            });
        });
    };
    WorkspaceManager.prototype.collectChildren = function (root, directory) {
        var target = node_path_1.default.join(root, directory);
        if (!node_fs_1.default.existsSync(target) || !node_fs_1.default.statSync(target).isDirectory()) {
            return [];
        }
        return node_fs_1.default.readdirSync(target, { withFileTypes: true })
            .filter(function (entry) { return entry.isDirectory(); })
            .map(function (entry) { return entry.name; });
    };
    return WorkspaceManager;
}(events_1.EventEmitter));
exports.WorkspaceManager = WorkspaceManager;
