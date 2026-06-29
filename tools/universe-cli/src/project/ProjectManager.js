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
exports.ProjectManager = exports.ProjectEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var ProjectRegistry_js_1 = require("./ProjectRegistry.js");
var ProjectLoader_js_1 = require("./ProjectLoader.js");
var ProjectInstaller_js_1 = require("./ProjectInstaller.js");
var ProjectLifecycle_js_1 = require("./ProjectLifecycle.js");
var ProjectValidator_js_1 = require("./ProjectValidator.js");
var ProjectDependency_js_1 = require("./ProjectDependency.js");
var ProjectContext_js_1 = require("./ProjectContext.js");
var ProjectBuilder_js_1 = require("./ProjectBuilder.js");
var ProjectTemplate_js_1 = require("./ProjectTemplate.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
exports.ProjectEvents = {
    ProjectCreated: "project.created",
    ProjectLoaded: "project.loaded",
    ProjectOpened: "project.opened",
    ProjectClosed: "project.closed",
    ProjectBuildStarted: "project.build.started",
    ProjectBuildFinished: "project.build.finished",
    ProjectCleaned: "project.cleaned",
    ProjectRemoved: "project.removed",
    ProjectError: "project.error"
};
var ProjectManager = /** @class */ (function () {
    function ProjectManager(projectRoot, container) {
        this.projectRoot = projectRoot;
        this.registry = new ProjectRegistry_js_1.ProjectRegistry();
        this.lifecycle = new ProjectLifecycle_js_1.ProjectLifecycleManager();
        this.validator = new ProjectValidator_js_1.ProjectValidator();
        this.dependencyResolver = new ProjectDependency_js_1.ProjectDependencyResolver();
        this.loadedProjects = new Map();
        this.loader = new ProjectLoader_js_1.ProjectLoader(projectRoot);
        this.container = container;
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        this.installer = new ProjectInstaller_js_1.ProjectInstaller(packageManager);
        var frameworkManager = FrameworkManager_js_1.FrameworkManager.getInstance();
        var pluginManager = PluginManager_js_1.PluginManager.getInstance();
        var configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
        var eventBus = EventManager_js_1.EventManager.getInstance();
        this.builder = new ProjectBuilder_js_1.ProjectBuilder(frameworkManager, container.resolve("RuntimeManager"), packageManager, pluginManager, configurationManager, container.resolve("WorkspaceManager"), container, eventBus);
    }
    ProjectManager.getInstance = function (projectRoot, container) {
        if (!ProjectManager.instance) {
            ProjectManager.instance = new ProjectManager(projectRoot !== null && projectRoot !== void 0 ? projectRoot : node_path_1.default.join(process.cwd(), "projects"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
        }
        return ProjectManager.instance;
    };
    ProjectManager.reset = function () {
        ProjectManager.instance = new ProjectManager(node_path_1.default.join(process.cwd(), "projects"), new Container_js_1.Container());
    };
    ProjectManager.prototype.discover = function () {
        if (!node_fs_1.default.existsSync(this.projectRoot)) {
            return [];
        }
        var projects = [];
        var entries = node_fs_1.default.readdirSync(this.projectRoot, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            if (entry.isDirectory() && !entry.name.startsWith(".")) {
                var projectPath = node_path_1.default.join(this.projectRoot, entry.name);
                var project = this.loader.load(projectPath);
                if (project) {
                    projects.push(project);
                }
            }
        }
        return projects;
    };
    ProjectManager.prototype.create = function (name, framework, outputPath) {
        ProjectTemplate_js_1.ProjectTemplate.generate(name, framework, outputPath);
        EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectCreated, { name: name, framework: framework }, "ProjectManager");
        return true;
    };
    ProjectManager.prototype.load = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var projectPath, project;
            return __generator(this, function (_a) {
                projectPath = node_path_1.default.join(this.projectRoot, projectId);
                project = this.loader.load(projectPath);
                if (!project) {
                    EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectError, { id: projectId, error: "Failed to load project" }, "ProjectManager");
                    return [2 /*return*/, false];
                }
                this.registry.register(project);
                this.lifecycle.transition(projectId, "created", "loaded");
                project.state = "loaded";
                EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectLoaded, { id: projectId }, "ProjectManager");
                return [2 /*return*/, true];
            });
        });
    };
    ProjectManager.prototype.validate = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var project, validation;
            return __generator(this, function (_a) {
                project = this.registry.get(projectId);
                if (!project) {
                    return [2 /*return*/, false];
                }
                validation = this.validator.validateProject(project);
                if (!validation.valid) {
                    EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectError, { id: projectId, error: validation.errors.join(", ") }, "ProjectManager");
                    return [2 /*return*/, false];
                }
                this.lifecycle.transition(projectId, "loaded", "validated");
                project.state = "validated";
                return [2 /*return*/, true];
            });
        });
    };
    ProjectManager.prototype.open = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var project, api, context, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        project = this.registry.get(projectId);
                        if (!project) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.loader.loadAPI(project)];
                    case 1:
                        api = _a.sent();
                        if (!api) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectError, { id: projectId, error: "Failed to load project API" }, "ProjectManager");
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(project);
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, api.open(context)];
                    case 3:
                        _a.sent();
                        this.loadedProjects.set(projectId, api);
                        this.lifecycle.transition(projectId, "validated", "opened");
                        project.state = "opened";
                        project.openedAt = Date.now();
                        EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectOpened, { id: projectId }, "ProjectManager");
                        return [2 /*return*/, true];
                    case 4:
                        error_1 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectError, { id: projectId, error: error_1.message }, "ProjectManager");
                        return [2 /*return*/, false];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    ProjectManager.prototype.close = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var project, api, context, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        project = this.registry.get(projectId);
                        api = this.loadedProjects.get(projectId);
                        if (!project || !api) {
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(project);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.close(context)];
                    case 2:
                        _a.sent();
                        this.lifecycle.transition(projectId, "opened", "closed");
                        project.state = "closed";
                        EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectClosed, { id: projectId }, "ProjectManager");
                        return [2 /*return*/, true];
                    case 3:
                        error_2 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectError, { id: projectId, error: error_2.message }, "ProjectManager");
                        return [2 /*return*/, false];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    ProjectManager.prototype.build = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var project, success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        project = this.registry.get(projectId);
                        if (!project) {
                            return [2 /*return*/, false];
                        }
                        this.lifecycle.transition(projectId, "opened", "building");
                        project.state = "building";
                        return [4 /*yield*/, this.builder.build(project)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            this.lifecycle.transition(projectId, "building", "built");
                            project.state = "built";
                            project.builtAt = Date.now();
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    ProjectManager.prototype.clean = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var project, success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        project = this.registry.get(projectId);
                        if (!project) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.builder.clean(project)];
                    case 1:
                        success = _a.sent();
                        return [2 /*return*/, success];
                }
            });
        });
    };
    ProjectManager.prototype.remove = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var project, projectPath;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.close(projectId)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.dispose(projectId)];
                    case 2:
                        _a.sent();
                        project = this.registry.get(projectId);
                        if (project) {
                            projectPath = node_path_1.default.join(this.projectRoot, projectId);
                            if (node_fs_1.default.existsSync(projectPath)) {
                                node_fs_1.default.rmSync(projectPath, { recursive: true, force: true });
                            }
                            this.registry.unregister(projectId);
                        }
                        EventManager_js_1.EventManager.getInstance().emit(exports.ProjectEvents.ProjectRemoved, { id: projectId }, "ProjectManager");
                        return [2 /*return*/, true];
                }
            });
        });
    };
    ProjectManager.prototype.dispose = function (projectId) {
        return __awaiter(this, void 0, void 0, function () {
            var api, error_3, project;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        api = this.loadedProjects.get(projectId);
                        if (!api) return [3 /*break*/, 5];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.dispose()];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        error_3 = _a.sent();
                        console.error("Error disposing project ".concat(projectId, ": ").concat(error_3.message));
                        return [3 /*break*/, 4];
                    case 4:
                        this.loadedProjects.delete(projectId);
                        _a.label = 5;
                    case 5:
                        project = this.registry.get(projectId);
                        if (project) {
                            this.lifecycle.transition(projectId, "closed", "disposed");
                            project.state = "disposed";
                        }
                        return [2 /*return*/, true];
                }
            });
        });
    };
    ProjectManager.prototype.doctor = function (projectId) {
        var project = this.registry.get(projectId);
        if (!project) {
            return { valid: false, errors: ["Project not found"], warnings: [] };
        }
        return this.validator.validateProject(project);
    };
    ProjectManager.prototype.list = function () {
        return this.registry.getAll();
    };
    ProjectManager.prototype.find = function (projectId) {
        return this.registry.get(projectId);
    };
    ProjectManager.prototype.info = function (projectId) {
        return this.registry.get(projectId);
    };
    ProjectManager.prototype.createContext = function (project) {
        var workspaceManager = this.container.resolve("WorkspaceManager");
        var runtimeManager = this.container.resolve("RuntimeManager");
        var configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
        var eventBus = EventManager_js_1.EventManager.getInstance();
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        var pluginManager = PluginManager_js_1.PluginManager.getInstance();
        var frameworkManager = FrameworkManager_js_1.FrameworkManager.getInstance();
        return ProjectContext_js_1.ProjectContextFactory.create(runtimeManager, workspaceManager, frameworkManager, pluginManager, packageManager, configurationManager, this.container, eventBus, project);
    };
    return ProjectManager;
}());
exports.ProjectManager = ProjectManager;
