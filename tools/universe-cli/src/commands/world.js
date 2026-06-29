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
exports.worldCommand = void 0;
var commander_1 = require("commander");
var WorldManager_js_1 = require("../world/WorldManager.js");
exports.worldCommand = new commander_1.Command("world")
    .description("World management commands");
exports.worldCommand
    .command("create")
    .description("Create a new world")
    .argument("<name>")
    .argument("<displayName>")
    .action(function (name, displayName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, world;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.create(name, displayName)];
            case 2:
                world = _a.sent();
                if (world) {
                    console.log("World created: ".concat(world.id));
                }
                else {
                    console.log("Failed to create world");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("open")
    .description("Open a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, opened;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.open(world)];
            case 2:
                opened = _a.sent();
                if (opened) {
                    console.log("World opened: ".concat(opened.id));
                }
                else {
                    console.log("Failed to open world");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("save")
    .description("Save a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, saved;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.save(world)];
            case 2:
                saved = _a.sent();
                if (saved) {
                    console.log("World saved successfully");
                }
                else {
                    console.log("Failed to save world");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("close")
    .description("Close a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, closed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.close(world)];
            case 2:
                closed = _a.sent();
                if (closed) {
                    console.log("World closed successfully");
                }
                else {
                    console.log("Failed to close world");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("list")
    .description("List all worlds")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, worlds;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                worlds = manager.list();
                console.log("Worlds:");
                worlds.forEach(function (world) {
                    console.log("- ".concat(world.id, " - ").concat(world.displayName));
                });
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("info")
    .description("Show world information")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, info;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                info = manager.info(world);
                if (info) {
                    console.log("id: ".concat(info.id));
                    console.log("name: ".concat(info.name));
                    console.log("displayName: ".concat(info.displayName));
                    console.log("version: ".concat(info.version));
                    console.log("author: ".concat(info.author));
                    console.log("createdAt: ".concat(info.createdAt));
                    console.log("updatedAt: ".concat(info.updatedAt));
                }
                else {
                    console.log("World not found");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("validate")
    .description("Validate a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, valid;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.validate(world)];
            case 2:
                valid = _a.sent();
                if (valid) {
                    console.log("World validation: PASS");
                }
                else {
                    console.log("World validation: FAIL");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("build")
    .description("Build a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, built;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.build(world)];
            case 2:
                built = _a.sent();
                if (built) {
                    console.log("World built successfully");
                }
                else {
                    console.log("Failed to build world");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("clone")
    .description("Clone a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, cloned;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                return [4 /*yield*/, manager.clone(world)];
            case 2:
                cloned = _a.sent();
                if (cloned) {
                    console.log("World cloned: ".concat(cloned.id));
                }
                else {
                    console.log("Failed to clone world");
                }
                return [2 /*return*/];
        }
    });
}); });
exports.worldCommand
    .command("remove")
    .description("Remove a world")
    .argument("<world>")
    .action(function (world) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, removed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
            case 1:
                manager = _a.sent();
                removed = manager.remove(world);
                if (removed) {
                    console.log("World removed successfully");
                }
                else {
                    console.log("Failed to remove world");
                }
                return [2 /*return*/];
        }
    });
}); });
