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
exports.templateCommand = void 0;
var commander_1 = require("commander");
var TemplateManager_js_1 = require("../template/TemplateManager.js");
var templateCommand = new commander_1.Command("template").description("Manage HongMongKhoiNguyen templates");
exports.templateCommand = templateCommand;
templateCommand
    .command("create")
    .description("Create a new template")
    .argument("<name>")
    .option("-t, --type <type>", "Template type", "game")
    .option("-o, --output <outputPath>", "Output directory")
    .action(function (name, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, outputPath, success;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _c.sent();
                outputPath = (_a = options.output) !== null && _a !== void 0 ? _a : process.cwd();
                success = manager.create(name, (_b = options.type) !== null && _b !== void 0 ? _b : "game", outputPath);
                if (success) {
                    console.log("Template created: ".concat(name));
                }
                else {
                    console.error("Failed to create template: ".concat(name));
                }
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("install")
    .description("Install a template")
    .argument("<template>")
    .action(function (template) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.install(template)];
            case 2:
                success = _a.sent();
                if (success) {
                    console.log("Template installed: ".concat(template));
                }
                else {
                    console.error("Failed to install template: ".concat(template));
                }
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("uninstall")
    .description("Uninstall a template")
    .argument("<template>")
    .action(function (template) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.uninstall(template)];
            case 2:
                success = _a.sent();
                if (success) {
                    console.log("Template uninstalled: ".concat(template));
                }
                else {
                    console.error("Failed to uninstall template: ".concat(template));
                }
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("enable")
    .description("Enable a template")
    .argument("<template>")
    .action(function (template) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                success = manager.enable(template);
                if (success) {
                    console.log("Template enabled: ".concat(template));
                }
                else {
                    console.error("Failed to enable template: ".concat(template));
                }
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("disable")
    .description("Disable a template")
    .argument("<template>")
    .action(function (template) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                success = manager.disable(template);
                if (success) {
                    console.log("Template disabled: ".concat(template));
                }
                else {
                    console.error("Failed to disable template: ".concat(template));
                }
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("list")
    .description("List all templates")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, templates;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                templates = manager.list();
                console.log("Templates:");
                templates.forEach(function (template) {
                    console.log("- ".concat(template.id, " - ").concat(template.name, " (").concat(template.category, ")"));
                });
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("info")
    .description("Show template information")
    .argument("<template>")
    .action(function (template) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, info;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                info = manager.info(template);
                if (!info) {
                    console.error("Template not found: ".concat(template));
                    return [2 /*return*/];
                }
                console.log("id: ".concat(info.id));
                console.log("name: ".concat(info.name));
                console.log("description: ".concat(info.description));
                console.log("category: ".concat(info.category));
                console.log("version: ".concat(info.version));
                console.log("author: ".concat(info.author));
                console.log("icon: ".concat(info.icon));
                console.log("supportedPlatforms: ".concat(info.supportedPlatforms.join(", ")));
                console.log("tags: ".concat(info.tags.join(", ")));
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("validate")
    .description("Validate a template")
    .argument("<template>")
    .action(function (template) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, valid;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.validate(template)];
            case 2:
                valid = _a.sent();
                if (valid) {
                    console.log("Template validation: PASS");
                }
                else {
                    console.log("Template validation: FAIL");
                }
                return [2 /*return*/];
        }
    });
}); });
templateCommand
    .command("generate")
    .description("Generate a project from a template")
    .argument("<template>")
    .argument("<project>")
    .option("-o, --output <outputPath>", "Output directory")
    .action(function (template, project, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, outputPath, success;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
            case 1:
                manager = _b.sent();
                outputPath = (_a = options.output) !== null && _a !== void 0 ? _a : process.cwd();
                return [4 /*yield*/, manager.generate(template, project, outputPath)];
            case 2:
                success = _b.sent();
                if (success) {
                    console.log("Project generated: ".concat(project, " from template ").concat(template));
                }
                else {
                    console.error("Failed to generate project: ".concat(project));
                }
                return [2 /*return*/];
        }
    });
}); });
