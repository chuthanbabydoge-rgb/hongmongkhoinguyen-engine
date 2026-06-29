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
exports.PhysicsManager = void 0;
var PhysicsWorld_js_1 = require("./PhysicsWorld.js");
var PhysicsSettings_js_1 = require("./PhysicsSettings.js");
var PhysicsLogger_js_1 = require("./PhysicsLogger.js");
var Physics_js_1 = require("./Physics.js");
var PhysicsManager = /** @class */ (function () {
    function PhysicsManager() {
        this.worlds = new Map();
        this.initialized = false;
        this.paused = false;
        this.id = (0, Physics_js_1.createPhysicsId)();
        this.settings = new PhysicsSettings_js_1.PhysicsSettings();
        this.logger = new PhysicsLogger_js_1.PhysicsLogger(this.id);
    }
    PhysicsManager.getInstance = function () {
        if (!PhysicsManager.instance) {
            PhysicsManager.instance = new PhysicsManager();
        }
        return PhysicsManager.instance;
    };
    PhysicsManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (this.initialized) {
                    this.logger.warn("PhysicsManager already initialized");
                    return [2 /*return*/];
                }
                this.logger.log("Initializing PhysicsManager");
                this.initialized = true;
                this.logger.success("PhysicsManager initialized");
                return [2 /*return*/];
            });
        });
    };
    PhysicsManager.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, world;
            return __generator(this, function (_b) {
                if (!this.initialized) {
                    this.logger.warn("PhysicsManager not initialized");
                    return [2 /*return*/];
                }
                this.logger.log("Shutting down PhysicsManager");
                for (_i = 0, _a = this.worlds.values(); _i < _a.length; _i++) {
                    world = _a[_i];
                    world.destroy();
                }
                this.worlds.clear();
                this.initialized = false;
                this.logger.success("PhysicsManager shutdown");
                return [2 /*return*/];
            });
        });
    };
    PhysicsManager.prototype.step = function (dt) {
        if (!this.initialized || this.paused) {
            return;
        }
        for (var _i = 0, _a = this.worlds.values(); _i < _a.length; _i++) {
            var world = _a[_i];
            world.step(dt);
        }
    };
    PhysicsManager.prototype.pause = function () {
        this.paused = true;
        this.logger.log("PhysicsManager paused");
    };
    PhysicsManager.prototype.resume = function () {
        this.paused = false;
        this.logger.log("PhysicsManager resumed");
    };
    PhysicsManager.prototype.createWorld = function (worldId) {
        var id = worldId || (0, Physics_js_1.createPhysicsId)();
        var world = new PhysicsWorld_js_1.PhysicsWorld(id, this.settings);
        this.worlds.set(id, world);
        this.logger.log("Created physics world: ".concat(id));
        return world;
    };
    PhysicsManager.prototype.destroyWorld = function (worldId) {
        var world = this.worlds.get(worldId);
        if (world) {
            world.destroy();
            this.worlds.delete(worldId);
            this.logger.log("Destroyed physics world: ".concat(worldId));
            return true;
        }
        return false;
    };
    PhysicsManager.prototype.getWorld = function (worldId) {
        return this.worlds.get(worldId);
    };
    PhysicsManager.prototype.getWorlds = function () {
        return Array.from(this.worlds.values());
    };
    PhysicsManager.prototype.raycast = function (origin, direction, maxDistance) {
        // Default to first world
        var world = this.worlds.values().next().value;
        if (world) {
            return world.raycast(origin, direction, maxDistance);
        }
        return null;
    };
    PhysicsManager.prototype.overlap = function (position, radius) {
        var world = this.worlds.values().next().value;
        if (world) {
            return world.overlap(position, radius);
        }
        return [];
    };
    PhysicsManager.prototype.sweep = function (start, end, radius) {
        var world = this.worlds.values().next().value;
        if (world) {
            return world.sweep(start, end, radius);
        }
        return null;
    };
    PhysicsManager.prototype.simulate = function (dt) {
        this.step(dt);
    };
    PhysicsManager.prototype.getSettings = function () {
        return this.settings;
    };
    PhysicsManager.prototype.getLogger = function () {
        return this.logger;
    };
    PhysicsManager.prototype.isInitialized = function () {
        return this.initialized;
    };
    PhysicsManager.prototype.isPaused = function () {
        return this.paused;
    };
    PhysicsManager.prototype.clear = function () {
        for (var _i = 0, _a = this.worlds.values(); _i < _a.length; _i++) {
            var world = _a[_i];
            world.destroy();
        }
        this.worlds.clear();
    };
    return PhysicsManager;
}());
exports.PhysicsManager = PhysicsManager;
