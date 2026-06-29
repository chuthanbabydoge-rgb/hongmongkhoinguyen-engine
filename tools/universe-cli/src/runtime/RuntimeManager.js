"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.RuntimeManager = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var events_1 = require("events");
var RuntimeContext_js_1 = require("./RuntimeContext.js");
var RuntimeExecutor_js_1 = require("./RuntimeExecutor.js");
var RuntimePipeline_js_1 = require("./RuntimePipeline.js");
var RuntimeRegistry_js_1 = require("./RuntimeRegistry.js");
var RuntimeTask_js_1 = require("./RuntimeTask.js");
var EventManager_js_1 = require("../events/EventManager.js");
var EventTypes_js_1 = require("../events/EventTypes.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var RuntimeManager = /** @class */ (function (_super) {
    __extends(RuntimeManager, _super);
    function RuntimeManager() {
        var _this = _super.call(this) || this;
        _this.registry = new RuntimeRegistry_js_1.RuntimeRegistry();
        _this.executor = new RuntimeExecutor_js_1.RuntimeExecutor(_this.registry);
        _this.pipeline = RuntimePipeline_js_1.RuntimePipeline.buildPipeline();
        _this.state = "stopped";
        _this.workspaceRoot = process.cwd();
        _this.registerBuiltInTasks();
        return _this;
    }
    RuntimeManager.create = function (container) {
        return __awaiter(this, void 0, void 0, function () {
            var manager, configManager;
            return __generator(this, function (_a) {
                manager = new RuntimeManager();
                if (container) {
                    manager.container = container;
                }
                configManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
                configManager.load({ scope: "runtime", root: process.cwd() });
                return [2 /*return*/, manager];
            });
        });
    };
    RuntimeManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.state = "initializing";
                return [2 /*return*/];
            });
        });
    };
    RuntimeManager.prototype.load = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.state = "loading";
                return [2 /*return*/];
            });
        });
    };
    RuntimeManager.prototype.start = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            var context;
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.workspaceRoot = workspaceRoot;
                        this.state = "starting";
                        return [4 /*yield*/, RuntimeContext_js_1.RuntimeContextFactory.create(workspaceRoot)];
                    case 1:
                        context = _a.sent();
                        this.state = "running";
                        return [4 /*yield*/, this.executor.executeAll(context)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    RuntimeManager.prototype.stop = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.state = "stopping";
                EventManager_js_1.EventManager.getInstance().emit(EventTypes_js_1.EventTypes.RuntimeStopped, { workspaceRoot: this.workspaceRoot }, "RuntimeManager");
                this.executor.cancel();
                this.state = "stopped";
                return [2 /*return*/];
            });
        });
    };
    RuntimeManager.prototype.restart = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.stop()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.start(workspaceRoot)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    RuntimeManager.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.state = "destroyed";
                return [2 /*return*/];
            });
        });
    };
    RuntimeManager.prototype.status = function () {
        return {
            state: this.state,
            workspaceRoot: this.workspaceRoot,
            activeTasks: this.registry.list().map(function (task) { return task.id; })
        };
    };
    RuntimeManager.prototype.run = function (taskId_1) {
        return __awaiter(this, arguments, void 0, function (taskId, workspaceRoot) {
            var context;
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, RuntimeContext_js_1.RuntimeContextFactory.create(workspaceRoot)];
                    case 1:
                        context = _a.sent();
                        return [2 /*return*/, this.executor.execute(taskId, context)];
                }
            });
        });
    };
    RuntimeManager.prototype.build = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                return [2 /*return*/, this.run("build", workspaceRoot)];
            });
        });
    };
    RuntimeManager.prototype.dev = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                return [2 /*return*/, this.run("dev", workspaceRoot)];
            });
        });
    };
    RuntimeManager.prototype.test = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                return [2 /*return*/, this.run("test", workspaceRoot)];
            });
        });
    };
    RuntimeManager.prototype.clean = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                return [2 /*return*/, this.run("clean", workspaceRoot)];
            });
        });
    };
    RuntimeManager.prototype.publish = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                return [2 /*return*/, this.run("publish", workspaceRoot)];
            });
        });
    };
    RuntimeManager.prototype.watch = function () {
        return __awaiter(this, arguments, void 0, function (workspaceRoot) {
            if (workspaceRoot === void 0) { workspaceRoot = process.cwd(); }
            return __generator(this, function (_a) {
                return [2 /*return*/, this.run("watch", workspaceRoot)];
            });
        });
    };
    RuntimeManager.prototype.register = function (task) {
        this.registry.register(task);
    };
    RuntimeManager.prototype.listTasks = function () {
        return this.registry.list().map(function (task) { return task.id; });
    };
    RuntimeManager.prototype.registerBuiltInTasks = function () {
        var _this = this;
        this.register(new BuiltInRuntimeTask("build", "Build", "Build the workspace or project", function (context) { return __awaiter(_this, void 0, void 0, function () {
            var packageJsonPath, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        packageJsonPath = node_path_1.default.join(context.workspaceRoot, "package.json");
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, promises_1.default.access(packageJsonPath)];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _b.sent();
                        console.log("[runtime] No package.json at ".concat(context.workspaceRoot, "; skipping build."));
                        return [2 /*return*/];
                    case 4:
                        console.log("[runtime] Building ".concat(context.workspaceRoot));
                        return [2 /*return*/];
                }
            });
        }); }));
        this.register(new BuiltInRuntimeTask("run", "Run", "Run the workspace or project", function (context) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log("[runtime] Running ".concat(context.workspaceRoot));
                return [2 /*return*/];
            });
        }); }));
        this.register(new BuiltInRuntimeTask("dev", "Development", "Start the development workflow", function (context) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log("[runtime] Starting dev workflow for ".concat(context.workspaceRoot));
                return [2 /*return*/];
            });
        }); }));
        this.register(new BuiltInRuntimeTask("watch", "Watch", "Watch for changes", function (context) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log("[runtime] Watching ".concat(context.workspaceRoot));
                return [2 /*return*/];
            });
        }); }));
        this.register(new BuiltInRuntimeTask("test", "Test", "Run tests", function (context) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log("[runtime] Running tests for ".concat(context.workspaceRoot));
                return [2 /*return*/];
            });
        }); }));
        this.register(new BuiltInRuntimeTask("clean", "Clean", "Clean build artifacts", function (context) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log("[runtime] Cleaning ".concat(context.workspaceRoot));
                return [2 /*return*/];
            });
        }); }));
        this.register(new BuiltInRuntimeTask("publish", "Publish", "Publish the workspace or project", function (context) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log("[runtime] Publishing ".concat(context.workspaceRoot));
                return [2 /*return*/];
            });
        }); }));
    };
    return RuntimeManager;
}(events_1.EventEmitter));
exports.RuntimeManager = RuntimeManager;
var BuiltInRuntimeTask = /** @class */ (function (_super) {
    __extends(BuiltInRuntimeTask, _super);
    function BuiltInRuntimeTask(id, name, description, onExecute) {
        var _this = _super.call(this, { id: id, name: name, description: description, priority: 100, enabled: true }) || this;
        _this.onExecute = onExecute;
        return _this;
    }
    BuiltInRuntimeTask.prototype.validate = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, true];
            });
        });
    };
    BuiltInRuntimeTask.prototype.execute = function (context) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.onExecute(context)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BuiltInRuntimeTask.prototype.rollback = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, undefined];
            });
        });
    };
    BuiltInRuntimeTask.prototype.dispose = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, undefined];
            });
        });
    };
    return BuiltInRuntimeTask;
}(RuntimeTask_js_1.RuntimeTask));
