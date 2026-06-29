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
exports.frameworkCommand = void 0;
var commander_1 = require("commander");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
var FrameworkTemplate_js_1 = require("../framework/FrameworkTemplate.js");
var frameworkCommand = new commander_1.Command("framework").description("Manage HongMongKhoiNguyen frameworks");
exports.frameworkCommand = frameworkCommand;
frameworkCommand
    .command("create")
    .description("Create a new framework")
    .argument("<name>")
    .argument("<type>")
    .option("-o, --output <outputPath>", "Output directory")
    .action(function (name, type, options) { return __awaiter(void 0, void 0, void 0, function () {
    var outputPath;
    var _a;
    return __generator(this, function (_b) {
        outputPath = (_a = options.output) !== null && _a !== void 0 ? _a : process.cwd();
        FrameworkTemplate_js_1.FrameworkTemplate.generate(name, type, outputPath);
        console.log("Framework created: ".concat(name));
        return [2 /*return*/];
    });
}); });
frameworkCommand
    .command("install")
    .description("Install a framework")
    .argument("<frameworkId>")
    .option("-p, --project <projectRoot>", "Project root directory")
    .action(function (frameworkId, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, projectRoot, success;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                manager = FrameworkManager_js_1.FrameworkManager.getInstance();
                projectRoot = (_a = options.project) !== null && _a !== void 0 ? _a : process.cwd();
                return [4 /*yield*/, manager.install(frameworkId, projectRoot)];
            case 1:
                success = _b.sent();
                if (success) {
                    console.log("Framework installed: ".concat(frameworkId));
                }
                else {
                    console.error("Failed to install framework: ".concat(frameworkId));
                }
                return [2 /*return*/];
        }
    });
}); });
frameworkCommand
    .command("uninstall")
    .description("Uninstall a framework")
    .argument("<frameworkId>")
    .option("-p, --project <projectRoot>", "Project root directory")
    .action(function (frameworkId, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, projectRoot, success;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                manager = FrameworkManager_js_1.FrameworkManager.getInstance();
                projectRoot = (_a = options.project) !== null && _a !== void 0 ? _a : process.cwd();
                return [4 /*yield*/, manager.uninstall(frameworkId, projectRoot)];
            case 1:
                success = _b.sent();
                if (success) {
                    console.log("Framework uninstalled: ".concat(frameworkId));
                }
                else {
                    console.error("Failed to uninstall framework: ".concat(frameworkId));
                }
                return [2 /*return*/];
        }
    });
}); });
frameworkCommand
    .command("enable")
    .description("Enable a framework")
    .argument("<frameworkId>")
    .action(function (frameworkId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        manager = FrameworkManager_js_1.FrameworkManager.getInstance();
        success = manager.enable(frameworkId);
        if (success) {
            console.log("Framework enabled: ".concat(frameworkId));
        }
        else {
            console.error("Failed to enable framework: ".concat(frameworkId));
        }
        return [2 /*return*/];
    });
}); });
frameworkCommand
    .command("disable")
    .description("Disable a framework")
    .argument("<frameworkId>")
    .action(function (frameworkId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        manager = FrameworkManager_js_1.FrameworkManager.getInstance();
        success = manager.disable(frameworkId);
        if (success) {
            console.log("Framework disabled: ".concat(frameworkId));
        }
        else {
            console.error("Failed to disable framework: ".concat(frameworkId));
        }
        return [2 /*return*/];
    });
}); });
frameworkCommand
    .command("list")
    .description("List all frameworks")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, frameworks;
    return __generator(this, function (_a) {
        manager = FrameworkManager_js_1.FrameworkManager.getInstance();
        frameworks = manager.list();
        console.log("Available frameworks:");
        frameworks.forEach(function (framework) {
            console.log("- ".concat(framework.id, " - ").concat(framework.displayName, " (").concat(framework.type, ") - ").concat(framework.enabled ? "enabled" : "disabled"));
        });
        return [2 /*return*/];
    });
}); });
frameworkCommand
    .command("info")
    .description("Show framework information")
    .argument("<frameworkId>")
    .action(function (frameworkId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, framework;
    return __generator(this, function (_a) {
        manager = FrameworkManager_js_1.FrameworkManager.getInstance();
        framework = manager.info(frameworkId);
        if (!framework) {
            console.error("Framework not found: ".concat(frameworkId));
            return [2 /*return*/];
        }
        console.log("id: ".concat(framework.id));
        console.log("name: ".concat(framework.name));
        console.log("displayName: ".concat(framework.displayName));
        console.log("version: ".concat(framework.version));
        console.log("type: ".concat(framework.type));
        console.log("author: ".concat(framework.author));
        console.log("description: ".concat(framework.description));
        console.log("engine: ".concat(framework.engine));
        console.log("entry: ".concat(framework.entry));
        console.log("state: ".concat(framework.state));
        console.log("enabled: ".concat(framework.enabled));
        console.log("permissions: ".concat(framework.permissions.join(", ")));
        console.log("dependencies: ".concat(JSON.stringify(framework.dependencies, null, 2)));
        return [2 /*return*/];
    });
}); });
frameworkCommand
    .command("validate")
    .description("Validate a framework")
    .argument("<frameworkId>")
    .action(function (frameworkId) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, valid;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = FrameworkManager_js_1.FrameworkManager.getInstance();
                return [4 /*yield*/, manager.validate(frameworkId)];
            case 1:
                valid = _a.sent();
                if (valid) {
                    console.log("Framework validation: PASS");
                }
                else {
                    console.log("Framework validation: FAIL");
                }
                return [2 /*return*/];
        }
    });
}); });
