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
exports.RuntimeExecutor = void 0;
var RuntimeExecutor = /** @class */ (function () {
    function RuntimeExecutor(registry) {
        this.registry = registry;
        this.queueItems = [];
    }
    RuntimeExecutor.prototype.queue = function (task) {
        this.queueItems.push(task);
    };
    RuntimeExecutor.prototype.execute = function (taskId, context) {
        return __awaiter(this, void 0, void 0, function () {
            var task;
            return __generator(this, function (_a) {
                task = this.registry.find(taskId);
                if (!task) {
                    throw new Error("Runtime task not found: ".concat(taskId));
                }
                return [2 /*return*/, this.executeTask(task, context)];
            });
        });
    };
    RuntimeExecutor.prototype.executeAll = function (context) {
        return __awaiter(this, void 0, void 0, function () {
            var tasks, _i, tasks_1, task, runtimeContext;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        tasks = this.queueItems.splice(0);
                        _i = 0, tasks_1 = tasks;
                        _a.label = 1;
                    case 1:
                        if (!(_i < tasks_1.length)) return [3 /*break*/, 4];
                        task = tasks_1[_i];
                        runtimeContext = context !== null && context !== void 0 ? context : {
                            workspaceRoot: process.cwd(),
                            modules: [],
                            plugins: [],
                            environment: {},
                            configuration: {},
                            apps: [],
                            services: [],
                            packages: []
                        };
                        return [4 /*yield*/, this.executeTask(task, runtimeContext)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    RuntimeExecutor.prototype.cancel = function () {
        this.queueItems.splice(0);
    };
    RuntimeExecutor.prototype.executeTask = function (task, context) {
        return __awaiter(this, void 0, void 0, function () {
            var valid, startedAt, elapsed, error_1, elapsed;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, task.validate(context)];
                    case 1:
                        valid = _a.sent();
                        if (!valid) {
                            throw new Error("Runtime task validation failed: ".concat(task.id));
                        }
                        startedAt = Date.now();
                        console.log("[runtime] START ".concat(task.id));
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 6]);
                        return [4 /*yield*/, task.execute(context)];
                    case 3:
                        _a.sent();
                        elapsed = Date.now() - startedAt;
                        console.log("[runtime] SUCCESS ".concat(task.id, " (").concat(elapsed, "ms)"));
                        return [3 /*break*/, 6];
                    case 4:
                        error_1 = _a.sent();
                        elapsed = Date.now() - startedAt;
                        console.log("[runtime] FAILED ".concat(task.id, " (").concat(elapsed, "ms)"));
                        return [4 /*yield*/, task.rollback(context)];
                    case 5:
                        _a.sent();
                        throw error_1;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    return RuntimeExecutor;
}());
exports.RuntimeExecutor = RuntimeExecutor;
