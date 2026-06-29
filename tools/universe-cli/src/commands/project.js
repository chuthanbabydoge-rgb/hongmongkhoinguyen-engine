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
exports.projectCommand = void 0;
var commander_1 = require("commander");
var ProjectManager_js_1 = require("../project/ProjectManager.js");
var projectCommand = new commander_1.Command("project").description("Manage HongMongKhoiNguyen projects");
exports.projectCommand = projectCommand;
projectCommand
    .command("create")
    .description("Create a new project")
    .argument("<name>")
    .option("-f, --framework <framework>", "Framework to use", "game")
    .option("-o, --output <outputPath>", "Output directory")
    .action(function (name, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, outputPath, success;
    var _a, _b;
    return __generator(this, function (_c) {
        manager = ProjectManager_js_1.ProjectManager.getInstance();
        outputPath = (_a = options.output) !== null && _a !== void 0 ? _a : process.cwd();
        success = manager.create(name, (_b = options.framework) !== null && _b !== void 0 ? _b : "game", outputPath);
        if (success) {
            console.log("Project created: ".concat(name));
        }
        else {
            console.error("Failed to create project: ".concat(name));
        }
        return [2 /*return*/];
    });
}); });
projectCommand
    .command("open")
    .description("Open a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = ProjectManager_js_1.ProjectManager.getInstance();
                return [4 /*yield*/, manager.open(projectId)];
            case 1:
                success = _a.sent();
                if (success) {
                    console.log("Project opened: ".concat(projectId));
                }
                else {
                    console.error("Failed to open project: ".concat(projectId));
                }
                return [2 /*return*/];
        }
    });
}); });
projectCommand
    .command("close")
    .description("Close a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = ProjectManager_js_1.ProjectManager.getInstance();
                return [4 /*yield*/, manager.close(projectId)];
            case 1:
                success = _a.sent();
                if (success) {
                    console.log("Project closed: ".concat(projectId));
                }
                else {
                    console.error("Failed to close project: ".concat(projectId));
                }
                return [2 /*return*/];
        }
    });
}); });
projectCommand
    .command("list")
    .description("List all projects")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, projects;
    return __generator(this, function (_a) {
        manager = ProjectManager_js_1.ProjectManager.getInstance();
        projects = manager.list();
        console.log("Projects:");
        projects.forEach(function (project) {
            console.log("- ".concat(project.id, " - ").concat(project.displayName, " (").concat(project.type, ") - ").concat(project.state));
        });
        return [2 /*return*/];
    });
}); });
projectCommand
    .command("info")
    .description("Show project information")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, project;
    return __generator(this, function (_a) {
        manager = ProjectManager_js_1.ProjectManager.getInstance();
        project = manager.info(projectId);
        if (!project) {
            console.error("Project not found: ".concat(projectId));
            return [2 /*return*/];
        }
        console.log("id: ".concat(project.id));
        console.log("name: ".concat(project.name));
        console.log("displayName: ".concat(project.displayName));
        console.log("version: ".concat(project.version));
        console.log("type: ".concat(project.type));
        console.log("framework: ".concat(project.framework));
        console.log("engine: ".concat(project.engine));
        console.log("workspace: ".concat(project.workspace));
        console.log("runtime: ".concat(project.runtime));
        console.log("state: ".concat(project.state));
        console.log("path: ".concat(project.path));
        console.log("createdAt: ".concat(project.createdAt));
        console.log("openedAt: ".concat(project.openedAt));
        console.log("builtAt: ".concat(project.builtAt));
        return [2 /*return*/];
    });
}); });
projectCommand
    .command("validate")
    .description("Validate a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, valid;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = ProjectManager_js_1.ProjectManager.getInstance();
                return [4 /*yield*/, manager.validate(projectId)];
            case 1:
                valid = _a.sent();
                if (valid) {
                    console.log("Project validation: PASS");
                }
                else {
                    console.log("Project validation: FAIL");
                }
                return [2 /*return*/];
        }
    });
}); });
projectCommand
    .command("build")
    .description("Build a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = ProjectManager_js_1.ProjectManager.getInstance();
                return [4 /*yield*/, manager.build(projectId)];
            case 1:
                success = _a.sent();
                if (success) {
                    console.log("Project built: ".concat(projectId));
                }
                else {
                    console.error("Failed to build project: ".concat(projectId));
                }
                return [2 /*return*/];
        }
    });
}); });
projectCommand
    .command("clean")
    .description("Clean a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = ProjectManager_js_1.ProjectManager.getInstance();
                return [4 /*yield*/, manager.clean(projectId)];
            case 1:
                success = _a.sent();
                if (success) {
                    console.log("Project cleaned: ".concat(projectId));
                }
                else {
                    console.error("Failed to clean project: ".concat(projectId));
                }
                return [2 /*return*/];
        }
    });
}); });
projectCommand
    .command("doctor")
    .description("Run diagnostics on a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, result;
    return __generator(this, function (_a) {
        manager = ProjectManager_js_1.ProjectManager.getInstance();
        result = manager.doctor(projectId);
        console.log("Validation result: ".concat(result.valid ? "PASS" : "FAIL"));
        if (result.errors.length > 0) {
            console.log("Errors:");
            result.errors.forEach(function (err) { return console.log("  - ".concat(err)); });
        }
        if (result.warnings.length > 0) {
            console.log("Warnings:");
            result.warnings.forEach(function (warn) { return console.log("  - ".concat(warn)); });
        }
        return [2 /*return*/];
    });
}); });
projectCommand
    .command("remove")
    .description("Remove a project")
    .argument("<projectId>")
    .action(function (projectId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = ProjectManager_js_1.ProjectManager.getInstance();
                return [4 /*yield*/, manager.remove(projectId)];
            case 1:
                success = _a.sent();
                if (success) {
                    console.log("Project removed: ".concat(projectId));
                }
                else {
                    console.error("Failed to remove project: ".concat(projectId));
                }
                return [2 /*return*/];
        }
    });
}); });
