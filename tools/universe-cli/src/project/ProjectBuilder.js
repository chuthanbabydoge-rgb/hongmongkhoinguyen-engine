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
exports.ProjectBuilder = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var ProjectBuilder = /** @class */ (function () {
    function ProjectBuilder(frameworkManager, runtimeManager, packageManager, pluginManager, configurationManager, workspaceManager, container, eventBus) {
        this.frameworkManager = frameworkManager;
        this.runtimeManager = runtimeManager;
        this.packageManager = packageManager;
        this.pluginManager = pluginManager;
        this.configurationManager = configurationManager;
        this.workspaceManager = workspaceManager;
        this.container = container;
        this.eventBus = eventBus;
    }
    ProjectBuilder.prototype.build = function (project) {
        return __awaiter(this, void 0, void 0, function () {
            var distPath, framework, buildPath, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        distPath = node_path_1.default.join(project.path, "dist");
                        if (!node_fs_1.default.existsSync(distPath)) {
                            node_fs_1.default.mkdirSync(distPath, { recursive: true });
                        }
                        this.eventBus.emit("project.build.started", { projectId: project.id }, "ProjectBuilder");
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 6, , 7]);
                        framework = this.frameworkManager.info(project.framework);
                        if (!framework) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.frameworkManager.initialize(project.framework)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.frameworkManager.start(project.framework)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [4 /*yield*/, this.runtimeManager.start()];
                    case 5:
                        _a.sent();
                        buildPath = node_path_1.default.join(project.path, project.build);
                        if (node_fs_1.default.existsSync(buildPath)) {
                            this.copyDirectory(buildPath, distPath);
                        }
                        this.eventBus.emit("project.build.finished", { projectId: project.id, success: true }, "ProjectBuilder");
                        return [2 /*return*/, true];
                    case 6:
                        error_1 = _a.sent();
                        this.eventBus.emit("project.build.finished", { projectId: project.id, success: false, error: error_1.message }, "ProjectBuilder");
                        return [2 /*return*/, false];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    ProjectBuilder.prototype.clean = function (project) {
        return __awaiter(this, void 0, void 0, function () {
            var distPath, tempPath;
            return __generator(this, function (_a) {
                distPath = node_path_1.default.join(project.path, "dist");
                tempPath = node_path_1.default.join(project.path, "temp");
                if (node_fs_1.default.existsSync(distPath)) {
                    node_fs_1.default.rmSync(distPath, { recursive: true, force: true });
                }
                if (node_fs_1.default.existsSync(tempPath)) {
                    node_fs_1.default.rmSync(tempPath, { recursive: true, force: true });
                }
                this.eventBus.emit("project.cleaned", { projectId: project.id }, "ProjectBuilder");
                return [2 /*return*/, true];
            });
        });
    };
    ProjectBuilder.prototype.copyDirectory = function (src, dest) {
        if (!node_fs_1.default.existsSync(dest)) {
            node_fs_1.default.mkdirSync(dest, { recursive: true });
        }
        var entries = node_fs_1.default.readdirSync(src, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            var srcPath = node_path_1.default.join(src, entry.name);
            var destPath = node_path_1.default.join(dest, entry.name);
            if (entry.isDirectory()) {
                this.copyDirectory(srcPath, destPath);
            }
            else {
                node_fs_1.default.copyFileSync(srcPath, destPath);
            }
        }
    };
    return ProjectBuilder;
}());
exports.ProjectBuilder = ProjectBuilder;
