"use strict";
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
exports.SceneGraph = void 0;
var SceneGraph = /** @class */ (function () {
    function SceneGraph(rootNode) {
        this.rootNode = rootNode;
    }
    SceneGraph.prototype.traverseDFS = function (callback) {
        var traverse = function (node) {
            callback(node);
            for (var _i = 0, _a = node.children; _i < _a.length; _i++) {
                var child = _a[_i];
                traverse(child);
            }
        };
        traverse(this.rootNode);
    };
    SceneGraph.prototype.traverseBFS = function (callback) {
        var queue = [this.rootNode];
        while (queue.length > 0) {
            var node = queue.shift();
            callback(node);
            queue.push.apply(queue, node.children);
        }
    };
    SceneGraph.prototype.visit = function (visitor) {
        this.traverseDFS(visitor);
    };
    SceneGraph.prototype.query = function (predicate) {
        var results = [];
        this.traverseDFS(function (node) {
            if (predicate(node)) {
                results.push(node);
            }
        });
        return results;
    };
    SceneGraph.prototype.search = function (name) {
        return this.rootNode.findByName(name);
    };
    SceneGraph.prototype[Symbol.iterator] = function () {
        var nodes, _i, nodes_1, node;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    nodes = [];
                    this.traverseDFS(function (node) { return nodes.push(node); });
                    _i = 0, nodes_1 = nodes;
                    _a.label = 1;
                case 1:
                    if (!(_i < nodes_1.length)) return [3 /*break*/, 4];
                    node = nodes_1[_i];
                    return [4 /*yield*/, node];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    };
    return SceneGraph;
}());
exports.SceneGraph = SceneGraph;
