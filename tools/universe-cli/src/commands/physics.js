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
exports.physicsCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../physics/index.js");
exports.physicsCommand = new commander_1.Command("physics");
exports.physicsCommand
    .description("Physics engine management commands");
exports.physicsCommand
    .command("start")
    .description("Start the physics engine")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = index_js_1.PhysicsManager.getInstance();
                return [4 /*yield*/, manager.initialize()];
            case 1:
                _a.sent();
                console.log("Physics engine started");
                return [2 /*return*/];
        }
    });
}); });
exports.physicsCommand
    .command("stop")
    .description("Stop the physics engine")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = index_js_1.PhysicsManager.getInstance();
                return [4 /*yield*/, manager.shutdown()];
            case 1:
                _a.sent();
                console.log("Physics engine stopped");
                return [2 /*return*/];
        }
    });
}); });
exports.physicsCommand
    .command("pause")
    .description("Pause physics simulation")
    .action(function () {
    var manager = index_js_1.PhysicsManager.getInstance();
    manager.pause();
    console.log("Physics simulation paused");
});
exports.physicsCommand
    .command("resume")
    .description("Resume physics simulation")
    .action(function () {
    var manager = index_js_1.PhysicsManager.getInstance();
    manager.resume();
    console.log("Physics simulation resumed");
});
exports.physicsCommand
    .command("worlds")
    .description("List all physics worlds")
    .action(function () {
    var manager = index_js_1.PhysicsManager.getInstance();
    var worlds = manager.getWorlds();
    console.log("Physics Worlds:");
    if (worlds.length === 0) {
        console.log("  No worlds created");
    }
    else {
        for (var _i = 0, worlds_1 = worlds; _i < worlds_1.length; _i++) {
            var world = worlds_1[_i];
            console.log("  - ".concat(world.id, " (Bodies: ").concat(world.getBodies().length, ", Colliders: ").concat(world.getColliders().length, ")"));
        }
    }
});
exports.physicsCommand
    .command("create-world")
    .description("Create a new physics world")
    .argument("[id]", "World ID")
    .action(function (id) {
    var manager = index_js_1.PhysicsManager.getInstance();
    var world = manager.createWorld(id);
    console.log("Created world: ".concat(world.id));
});
exports.physicsCommand
    .command("destroy-world")
    .description("Destroy a physics world")
    .argument("<id>", "World ID")
    .action(function (id) {
    var manager = index_js_1.PhysicsManager.getInstance();
    manager.destroyWorld(id);
    console.log("Destroyed world: ".concat(id));
});
exports.physicsCommand
    .command("stats")
    .description("Show physics statistics")
    .action(function () {
    var manager = index_js_1.PhysicsManager.getInstance();
    var worlds = manager.getWorlds();
    console.log("Physics Statistics:");
    console.log("  Worlds: ".concat(worlds.length));
    for (var _i = 0, worlds_2 = worlds; _i < worlds_2.length; _i++) {
        var world = worlds_2[_i];
        console.log("  World ".concat(world.id, ":"));
        console.log("    Bodies: ".concat(world.getBodies().length));
        console.log("    Colliders: ".concat(world.getColliders().length));
        console.log("    Constraints: ".concat(world.getConstraints().length));
        console.log("    Gravity: ".concat(world.getGravity()));
    }
});
exports.physicsCommand
    .command("validate")
    .description("Validate physics configuration")
    .action(function () {
    var validator = new index_js_1.PhysicsValidator();
    var result = validator.validateCurrent();
    console.log("Physics Validation:");
    console.log("  Valid: ".concat(result.valid));
    if (result.errors.length > 0) {
        console.log("  Errors:");
        for (var _i = 0, _a = result.errors; _i < _a.length; _i++) {
            var error = _a[_i];
            console.log("    - ".concat(error));
        }
    }
    if (result.warnings.length > 0) {
        console.log("  Warnings:");
        for (var _b = 0, _c = result.warnings; _b < _c.length; _b++) {
            var warning = _c[_b];
            console.log("    - ".concat(warning));
        }
    }
});
exports.physicsCommand
    .command("debug")
    .description("Debug mode control")
    .argument("<mode>", "Debug mode (enable, disable, list)")
    .action(function (mode) {
    var physicsDebugger = new index_js_1.PhysicsDebugger();
    if (mode === "enable") {
        physicsDebugger.enable();
        console.log("Physics debug mode enabled");
    }
    else if (mode === "disable") {
        physicsDebugger.disable();
        console.log("Physics debug mode disabled");
    }
    else if (mode === "list") {
        console.log("Debug Modes:");
        console.log("  Enabled: ".concat(physicsDebugger.isEnabled()));
        console.log("  Active Modes: ".concat(physicsDebugger.getModes().join(", ")));
    }
});
exports.physicsCommand
    .command("layers")
    .description("Collision layer management")
    .argument("<action>", "Action (list, add, remove)")
    .argument("[index]", "Layer index (for add/remove)")
    .argument("[name]", "Layer name (for add)")
    .action(function (action, index, name) {
    var layer = new index_js_1.CollisionLayer();
    if (action === "list") {
        console.log("Collision Layers:");
        var layers = layer.getLayers();
        for (var _i = 0, _a = layers.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], idx = _b[0], layerName = _b[1];
            console.log("  ".concat(idx, ": ").concat(layerName));
        }
        console.log("  Max Layers: ".concat(layer.getMaxLayers()));
    }
    else if (action === "add" && index !== undefined && name) {
        var idx = parseInt(index);
        var success = layer.addLayer(idx, name);
        if (success) {
            console.log("Added layer: ".concat(name, " at index ").concat(idx));
        }
        else {
            console.log("Failed to add layer at index ".concat(idx));
        }
    }
    else if (action === "remove" && index !== undefined) {
        var idx = parseInt(index);
        var success = layer.removeLayer(idx);
        if (success) {
            console.log("Removed layer at index ".concat(idx));
        }
        else {
            console.log("Failed to remove layer at index ".concat(idx));
        }
    }
});
exports.physicsCommand
    .command("matrix")
    .description("Collision matrix management")
    .argument("<action>", "Action (show, set)")
    .argument("[layerA]", "Layer A index")
    .argument("[layerB]", "Layer B index")
    .argument("[value]", "Collision value (true/false)")
    .action(function (action, layerA, layerB, value) {
    var matrix = new index_js_1.CollisionMatrix();
    if (action === "show") {
        console.log("Collision Matrix:");
        for (var i = 0; i < 32; i++) {
            for (var j = 0; j < 32; j++) {
                if (matrix.getCollision(i, j)) {
                    console.log("  Layer ".concat(i, " <-> Layer ").concat(j, ": enabled"));
                }
            }
        }
    }
    else if (action === "set" && layerA !== undefined && layerB !== undefined && value !== undefined) {
        var la = parseInt(layerA);
        var lb = parseInt(layerB);
        var val = value === "true";
        matrix.setCollision(la, lb, val);
        console.log("Set collision: Layer ".concat(la, " <-> Layer ").concat(lb, " = ").concat(val));
    }
});
exports.physicsCommand
    .command("raycast")
    .description("Perform a raycast test")
    .argument("<origin>", "Origin (x,y,z)")
    .argument("<direction>", "Direction (x,y,z)")
    .argument("[distance]", "Max distance")
    .action(function (origin, direction, distance) {
    var originArr = origin.split(",").map(Number);
    var dirArr = direction.split(",").map(Number);
    var maxDist = distance ? parseFloat(distance) : 1000;
    var hit = index_js_1.PhysicsQuery.raycast(originArr, dirArr, maxDist);
    console.log("Raycast Result:");
    if (hit) {
        console.log("  Hit: ".concat(hit.collider));
        console.log("  Point: ".concat(hit.point));
        console.log("  Distance: ".concat(hit.distance));
    }
    else {
        console.log("  No hit");
    }
});
exports.physicsCommand
    .command("overlap")
    .description("Perform an overlap test")
    .argument("<type>", "Overlap type (sphere, box)")
    .argument("<position>", "Position (x,y,z)")
    .argument("[params]", "Parameters (radius for sphere, size for box)")
    .action(function (type, position, params) {
    var posArr = position.split(",").map(Number);
    var colliders;
    if (type === "sphere" && params) {
        var radius = parseFloat(params);
        colliders = index_js_1.PhysicsQuery.overlapSphere(posArr, radius);
    }
    else if (type === "box" && params) {
        var size = params.split(",").map(Number);
        colliders = index_js_1.PhysicsQuery.overlapBox(posArr, size);
    }
    else {
        console.log("Invalid overlap type or missing parameters");
        return;
    }
    console.log("Overlap Result:");
    console.log("  Colliders found: ".concat(colliders.length));
    for (var _i = 0, colliders_1 = colliders; _i < colliders_1.length; _i++) {
        var collider = colliders_1[_i];
        console.log("    - ".concat(collider.id));
    }
});
exports.physicsCommand
    .command("sweep")
    .description("Perform a sweep test")
    .argument("<type>", "Sweep type (sphere, box)")
    .argument("<start>", "Start position (x,y,z)")
    .argument("<end>", "End position (x,y,z)")
    .argument("[params]", "Parameters (radius for sphere, size for box)")
    .action(function (type, start, end, params) {
    var startArr = start.split(",").map(Number);
    var endArr = end.split(",").map(Number);
    var hit;
    if (type === "sphere" && params) {
        var radius = parseFloat(params);
        hit = index_js_1.PhysicsQuery.sweepSphere(startArr, endArr, radius);
    }
    else if (type === "box" && params) {
        var size = params.split(",").map(Number);
        hit = index_js_1.PhysicsQuery.sweepBox(startArr, endArr, size);
    }
    else {
        console.log("Invalid sweep type or missing parameters");
        return;
    }
    console.log("Sweep Result:");
    if (hit) {
        console.log("  Hit: ".concat(hit.collider));
        console.log("  Point: ".concat(hit.point));
        console.log("  Distance: ".concat(hit.distance));
    }
    else {
        console.log("  No hit");
    }
});
exports.physicsCommand
    .command("settings")
    .description("Physics settings management")
    .argument("<action>", "Action (show, set)")
    .argument("[key]", "Setting key")
    .argument("[value]", "Setting value")
    .action(function (action, key, value) {
    var settings = new index_js_1.PhysicsSettings();
    if (action === "show") {
        console.log("Physics Settings:");
        console.log("  Gravity: ".concat(settings.getGravity()));
        console.log("  Solver Iterations: ".concat(settings.getSolverIterations()));
        console.log("  Velocity Iterations: ".concat(settings.getVelocityIterations()));
        console.log("  Substeps: ".concat(settings.getSubsteps()));
        console.log("  Fixed Delta Time: ".concat(settings.getFixedDeltaTime()));
        console.log("  CCD: ".concat(settings.getCCD()));
        console.log("  Sleeping: ".concat(settings.getSleeping()));
        console.log("  Max Bodies: ".concat(settings.getMaxBodies()));
        console.log("  Max Contacts: ".concat(settings.getMaxContacts()));
    }
    else if (action === "set" && key && value) {
        switch (key) {
            case "gravity":
                var grav = value.split(",").map(Number);
                settings.setGravity(grav);
                break;
            case "solverIterations":
                settings.setSolverIterations(parseInt(value));
                break;
            case "velocityIterations":
                settings.setVelocityIterations(parseInt(value));
                break;
            case "substeps":
                settings.setSubsteps(parseInt(value));
                break;
            case "ccd":
                settings.setCCD(value === "true");
                break;
            case "sleeping":
                settings.setSleeping(value === "true");
                break;
            default:
                console.log("Unknown setting: ".concat(key));
                return;
        }
        console.log("Set ".concat(key, " = ").concat(value));
    }
});
