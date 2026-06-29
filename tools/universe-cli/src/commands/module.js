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
exports.moduleCommand = void 0;
var node_path_1 = require("node:path");
var commander_1 = require("commander");
var ModuleManager_js_1 = require("../modules/ModuleManager.js");
var moduleCommand = new commander_1.Command("module").description("Manage HongMongKhoiNguyen modules");
exports.moduleCommand = moduleCommand;
var ensureProjectRoot = function (project) {
    return project ? node_path_1.default.resolve(project) : process.cwd();
};
moduleCommand
    .command("list")
    .description("List available and installed modules")
    .option("-p, --project <projectRoot>", "Project root directory")
    .action(function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, projectRoot, installed, available;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, ModuleManager_js_1.ModuleManager.create()];
            case 1:
                manager = _a.sent();
                projectRoot = ensureProjectRoot(options.project);
                installed = manager.listInstalled(projectRoot);
                available = manager.listAvailable();
                console.log("Available modules:");
                available.forEach(function (module) {
                    var installedMarker = installed.includes(module.id) ? "[installed]" : "";
                    console.log("- ".concat(module.id, " ").concat(installedMarker, " - ").concat(module.description));
                });
                if (installed.length > 0) {
                    console.log("\nInstalled modules:");
                    installed.forEach(function (moduleId) { return console.log("- ".concat(moduleId)); });
                }
                return [2 /*return*/];
        }
    });
}); });
moduleCommand
    .command("install")
    .description("Install a module and its dependencies")
    .argument("<moduleId>")
    .option("-p, --project <projectRoot>", "Project root directory")
    .action(function (moduleId, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, projectRoot;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, ModuleManager_js_1.ModuleManager.create()];
            case 1:
                manager = _a.sent();
                projectRoot = ensureProjectRoot(options.project);
                manager.install(moduleId, projectRoot);
                console.log("Module installed: ".concat(moduleId));
                return [2 /*return*/];
        }
    });
}); });
moduleCommand
    .command("remove")
    .description("Remove a module from the project")
    .argument("<moduleId>")
    .option("-p, --project <projectRoot>", "Project root directory")
    .action(function (moduleId, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, projectRoot;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, ModuleManager_js_1.ModuleManager.create()];
            case 1:
                manager = _a.sent();
                projectRoot = ensureProjectRoot(options.project);
                manager.remove(moduleId, projectRoot);
                console.log("Module removed: ".concat(moduleId));
                return [2 /*return*/];
        }
    });
}); });
moduleCommand
    .command("info")
    .description("Show module information")
    .argument("<moduleId>")
    .action(function (moduleId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, module, suggestion, hint;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, ModuleManager_js_1.ModuleManager.create()];
            case 1:
                manager = _a.sent();
                module = manager.info(moduleId);
                if (!module) {
                    suggestion = manager.registry.suggest(moduleId);
                    hint = suggestion ? " Did you mean '".concat(suggestion, "'?") : "";
                    throw new Error("Module not found: ".concat(moduleId, ".").concat(hint));
                }
                console.log("id: ".concat(module.id));
                console.log("name: ".concat(module.name));
                console.log("description: ".concat(module.description));
                console.log("version: ".concat(module.version));
                console.log("author: ".concat(module.author));
                console.log("category: ".concat(module.category));
                console.log("dependencies: ".concat(module.dependencies.join(", ")));
                console.log("tags: ".concat(module.tags.join(", ")));
                return [2 /*return*/];
        }
    });
}); });
