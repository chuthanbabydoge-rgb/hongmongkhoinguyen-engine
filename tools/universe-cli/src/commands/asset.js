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
exports.assetCommand = void 0;
var commander_1 = require("commander");
var AssetManager_js_1 = require("../asset/AssetManager.js");
exports.assetCommand = new commander_1.Command("asset")
    .description("Asset management commands");
exports.assetCommand
    .command("import")
    .description("Import an asset")
    .argument("<file>")
    .option("-o, --output <outputPath>", "Output directory")
    .action(function (file, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, outputPath, success;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _b.sent();
                outputPath = (_a = options.output) !== null && _a !== void 0 ? _a : process.cwd();
                return [4 /*yield*/, manager.import(file, outputPath)];
            case 2:
                success = _b.sent();
                if (success) {
                    console.log("Asset imported: ".concat(file));
                }
                else {
                    console.log("Failed to import asset");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("export")
    .description("Export an asset")
    .argument("<asset>")
    .argument("<outputPath>")
    .action(function (asset, outputPath) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.export(asset, outputPath)];
            case 2:
                success = _a.sent();
                if (success) {
                    console.log("Asset exported successfully");
                }
                else {
                    console.log("Failed to export asset");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("build")
    .description("Build all assets")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.build()];
            case 2:
                success = _a.sent();
                if (success) {
                    console.log("Assets built successfully");
                }
                else {
                    console.log("Failed to build assets");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("clean")
    .description("Clean build artifacts")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.clean()];
            case 2:
                success = _a.sent();
                if (success) {
                    console.log("Build artifacts cleaned successfully");
                }
                else {
                    console.log("Failed to clean build artifacts");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("list")
    .description("List all assets")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, assets;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                assets = manager.list();
                console.log("Assets:");
                assets.forEach(function (asset) {
                    console.log("- ".concat(asset.id, " - ").concat(asset.name, " (").concat(asset.type, ")"));
                });
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("info")
    .description("Show asset information")
    .argument("<asset>")
    .action(function (asset) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, info;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                info = manager.info(asset);
                if (info) {
                    console.log("id: ".concat(info.id));
                    console.log("name: ".concat(info.name));
                    console.log("type: ".concat(info.type));
                    console.log("version: ".concat(info.version));
                    console.log("author: ".concat(info.author));
                    console.log("source: ".concat(info.source));
                    console.log("output: ".concat(info.output));
                }
                else {
                    console.log("Asset not found");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("validate")
    .description("Validate an asset")
    .argument("<asset>")
    .action(function (asset) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, valid;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.validate(asset)];
            case 2:
                valid = _a.sent();
                if (valid) {
                    console.log("Asset validation: PASS");
                }
                else {
                    console.log("Asset validation: FAIL");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand
    .command("bundle")
    .description("Create an asset bundle")
    .argument("<bundleName>")
    .option("-o, --output <outputPath>", "Output directory")
    .action(function (bundleName, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, outputPath, success;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _b.sent();
                outputPath = (_a = options.output) !== null && _a !== void 0 ? _a : process.cwd();
                return [4 /*yield*/, manager.bundle(bundleName, outputPath)];
            case 2:
                success = _b.sent();
                if (success) {
                    console.log("Bundle created: ".concat(bundleName));
                }
                else {
                    console.log("Failed to create bundle");
                }
                return [2 /*return*/];
        }
    });
}); });
var cacheCommand = new commander_1.Command("cache").description("Cache management");
cacheCommand
    .command("clean")
    .description("Clean asset cache")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.cacheClean()];
            case 2:
                _a.sent();
                console.log("Cache cleaned successfully");
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand.addCommand(cacheCommand);
var databaseCommand = new commander_1.Command("database").description("Database management");
databaseCommand
    .command("rebuild")
    .description("Rebuild asset database")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.databaseRebuild()];
            case 2:
                _a.sent();
                console.log("Database rebuilt successfully");
                return [2 /*return*/];
        }
    });
}); });
exports.assetCommand.addCommand(databaseCommand);
