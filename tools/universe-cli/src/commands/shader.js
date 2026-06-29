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
exports.shaderCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../shader/index.js");
exports.shaderCommand = new commander_1.Command("shader");
exports.shaderCommand
    .description("Shader management commands");
exports.shaderCommand
    .command("create")
    .description("Create a new shader")
    .argument("<name>", "Shader name")
    .argument("<stage>", "Shader stage (Vertex, Fragment, Pixel, Geometry, TessellationControl, TessellationEvaluation, Compute, Mesh, Task, RayGeneration, AnyHit, ClosestHit, Miss, Intersection, Callable)")
    .argument("<language>", "Shader language (GLSL, HLSL, WGSL, MSL, SPIRV)")
    .action(function (name, stage, language) {
    var manager = index_js_1.ShaderManager.getInstance();
    var shader = manager.create(name, stage, language);
    if (shader) {
        console.log("Shader created: ".concat(shader.id));
    }
    else {
        console.log("Failed to create shader");
    }
});
exports.shaderCommand
    .command("compile")
    .description("Compile a shader")
    .argument("<id>", "Shader ID")
    .argument("<target>", "Compilation target (OpenGL, OpenGLES, DirectX11, DirectX12, Vulkan, Metal, WebGPU)")
    .action(function (id, target) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, compiled;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = index_js_1.ShaderManager.getInstance();
                return [4 /*yield*/, manager.compile(id, target)];
            case 1:
                compiled = _a.sent();
                console.log("Shader compiled: ".concat(compiled));
                return [2 /*return*/];
        }
    });
}); });
exports.shaderCommand
    .command("validate")
    .description("Validate a shader")
    .argument("<id>", "Shader ID")
    .action(function (id) {
    var manager = index_js_1.ShaderManager.getInstance();
    var valid = manager.validate(id);
    console.log("Shader valid: ".concat(valid));
});
exports.shaderCommand
    .command("reflect")
    .description("Reflect a shader")
    .argument("<id>", "Shader ID")
    .action(function (id) {
    var manager = index_js_1.ShaderManager.getInstance();
    var reflected = manager.reflect(id);
    console.log("Shader reflected: ".concat(reflected));
});
exports.shaderCommand
    .command("diagnostics")
    .description("Shader diagnostics")
    .argument("<id>", "Shader ID")
    .action(function (id) {
    var manager = index_js_1.ShaderManager.getInstance();
    var shader = manager.find(id);
    if (shader) {
        var diagnostics = new index_js_1.ShaderDiagnostics();
        var report = diagnostics.analyze(id, shader.source || "");
        var formatted = diagnostics.formatReport(report);
        for (var _i = 0, formatted_1 = formatted; _i < formatted_1.length; _i++) {
            var line = formatted_1[_i];
            console.log(line);
        }
    }
    else {
        console.log("Shader not found");
    }
});
exports.shaderCommand
    .command("hotreload")
    .description("Hot reload operations")
    .argument("<action>", "Action (enable, disable, status)")
    .action(function (action) {
    var hotReload = new index_js_1.ShaderHotReload();
    if (action === "enable") {
        hotReload.enable();
        console.log("Hot reload enabled");
    }
    else if (action === "disable") {
        hotReload.disable();
        console.log("Hot reload disabled");
    }
    else if (action === "status") {
        console.log("Hot reload enabled: ".concat(hotReload.isEnabled()));
    }
});
exports.shaderCommand
    .command("variants")
    .description("List shader variants")
    .argument("<id>", "Shader ID")
    .action(function (id) {
    var manager = index_js_1.ShaderManager.getInstance();
    var variants = manager.variant.listVariants(id);
    console.log("Variants: ".concat(variants.length));
});
exports.shaderCommand
    .command("cache")
    .description("Cache management")
    .argument("<action>", "Action (clean)")
    .action(function (action) {
    if (action === "clean") {
        var manager = index_js_1.ShaderManager.getInstance();
        manager.shaderCache.clear();
        console.log("Cache cleaned");
    }
});
exports.shaderCommand
    .command("library")
    .description("Shader library commands")
    .argument("<action>", "Action (list)")
    .action(function (action) {
    if (action === "list") {
        var manager = index_js_1.ShaderManager.getInstance();
        var categories = manager.library.listCategories();
        console.log("Categories:");
        for (var _i = 0, categories_1 = categories; _i < categories_1.length; _i++) {
            var category = categories_1[_i];
            console.log("  - ".concat(category));
        }
    }
});
exports.shaderCommand
    .command("info")
    .description("Show shader information")
    .argument("<id>", "Shader ID")
    .action(function (id) {
    var manager = index_js_1.ShaderManager.getInstance();
    var shader = manager.find(id);
    if (shader) {
        console.log("Shader Info:");
        console.log("  ID: ".concat(shader.id));
        console.log("  Name: ".concat(shader.name));
        console.log("  Stage: ".concat(shader.stage));
        console.log("  Language: ".concat(shader.language));
        console.log("  Entry Point: ".concat(shader.entryPoint));
        console.log("  Target: ".concat(shader.target));
        console.log("  Compiled: ".concat(shader.compiled));
        console.log("  Validated: ".concat(shader.validated));
        console.log("  Reflected: ".concat(shader.reflected));
    }
    else {
        console.log("Shader not found");
    }
});
