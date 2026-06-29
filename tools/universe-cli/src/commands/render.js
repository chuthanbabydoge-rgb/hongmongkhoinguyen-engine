"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../render/index.js");
exports.renderCommand = new commander_1.Command("render");
exports.renderCommand
    .description("Renderer management commands");
exports.renderCommand
    .command("list")
    .description("List all available renderers")
    .action(function () {
    var manager = index_js_1.RendererManager.getInstance();
    var renderers = manager.registry.list();
    console.log("Available Renderers:");
    if (renderers.length === 0) {
        console.log("  No renderers registered");
    }
    else {
        for (var _i = 0, renderers_1 = renderers; _i < renderers_1.length; _i++) {
            var renderer = renderers_1[_i];
            console.log("  - ".concat(renderer.backend.type, " (").concat(renderer.id, ")"));
        }
    }
});
exports.renderCommand
    .command("info")
    .description("Show renderer information")
    .action(function () {
    var manager = index_js_1.RendererManager.getInstance();
    var current = manager.getCurrentRenderer();
    if (current) {
        console.log("Current Renderer:");
        console.log("  ID: ".concat(current.id));
        console.log("  Type: ".concat(current.backend.type));
        console.log("  Name: ".concat(current.backend.name));
        console.log("  Initialized: ".concat(current.initialized));
    }
    else {
        console.log("No current renderer");
    }
});
exports.renderCommand
    .command("backend")
    .description("Show backend information")
    .action(function () {
    console.log("Available Backends:");
    console.log("  - Null");
    console.log("  - OpenGL");
    console.log("  - Vulkan");
    console.log("  - DirectX12");
    console.log("  - Metal");
    console.log("  - WebGPU");
});
exports.renderCommand
    .command("pipeline")
    .description("Pipeline management")
    .argument("<action>", "Action (list, execute)")
    .action(function (action) {
    var pipeline = new index_js_1.RenderPipeline();
    if (action === "list") {
        var passes = pipeline.list();
        console.log("Pipeline Passes:");
        for (var _i = 0, passes_1 = passes; _i < passes_1.length; _i++) {
            var pass = passes_1[_i];
            console.log("  - ".concat(pass.name, " (").concat(pass.type, ") - Priority: ").concat(pass.priority));
        }
    }
    else if (action === "execute") {
        pipeline.execute();
        console.log("Pipeline executed");
    }
});
exports.renderCommand
    .command("graph")
    .description("Graph management")
    .argument("<action>", "Action (validate)")
    .action(function (action) {
    var graph = new index_js_1.RenderGraph();
    if (action === "validate") {
        var valid = graph.validate();
        console.log("Graph valid: ".concat(valid));
    }
});
exports.renderCommand
    .command("stats")
    .description("Show render statistics")
    .action(function () {
    var stats = new index_js_1.RenderStatisticsManager();
    var statistics = stats.getStatistics();
    console.log("Render Statistics:");
    console.log("  Frame Count: ".concat(statistics.frameCount));
    console.log("  Draw Calls: ".concat(statistics.drawCalls));
    console.log("  Triangles: ".concat(statistics.triangles));
    console.log("  Vertices: ".concat(statistics.vertices));
    console.log("  FPS: ".concat(statistics.fps.toFixed(2)));
    console.log("  Frame Time: ".concat(statistics.frameTime.toFixed(2), "ms"));
});
exports.renderCommand
    .command("profiler")
    .description("Profiler management")
    .argument("<action>", "Action (report)")
    .action(function (action) {
    var profiler = new index_js_1.RenderProfiler();
    if (action === "report") {
        console.log(profiler.getReport());
    }
});
exports.renderCommand
    .command("status")
    .description("Show renderer status")
    .action(function () {
    var manager = index_js_1.RendererManager.getInstance();
    console.log("Renderer Status: ".concat(manager.status()));
});
exports.renderCommand
    .command("validate")
    .description("Validate renderer configuration")
    .action(function () {
    var manager = index_js_1.RendererManager.getInstance();
    var valid = manager.validate();
    console.log("Renderer Valid: ".concat(valid));
});
exports.renderCommand
    .command("start")
    .description("Start the renderer")
    .action(function () {
    var manager = index_js_1.RendererManager.getInstance();
    manager.start();
    console.log("Renderer started");
});
exports.renderCommand
    .command("stop")
    .description("Stop the renderer")
    .action(function () {
    var manager = index_js_1.RendererManager.getInstance();
    manager.stop();
    console.log("Renderer stopped");
});
