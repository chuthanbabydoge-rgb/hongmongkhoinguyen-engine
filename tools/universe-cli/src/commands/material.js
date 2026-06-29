"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.materialCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../material/index.js");
exports.materialCommand = new commander_1.Command("material");
exports.materialCommand
    .description("Material management commands");
exports.materialCommand
    .command("create")
    .description("Create a new material")
    .argument("<name>", "Material name")
    .argument("<type>", "Material type (Lit, Unlit, PBR, Phong, Blinn, Toon, Transparent, Masked, Terrain, Water, Skybox, UI, Particle, PostProcess, Custom)")
    .action(function (name, type) {
    var manager = index_js_1.MaterialManager.getInstance();
    var material = manager.create(name, type);
    if (material) {
        console.log("Material created: ".concat(material.id));
    }
    else {
        console.log("Failed to create material");
    }
});
exports.materialCommand
    .command("pbr")
    .description("Create a PBR material")
    .argument("<name>", "Material name")
    .argument("<shader>", "Shader name")
    .option("--baseColor <color>", "Base color (r,g,b,a)", "1,1,1,1")
    .option("--metallic <value>", "Metallic value", "0")
    .option("--roughness <value>", "Roughness value", "0.5")
    .action(function (name, shader, options) {
    var baseColor = options.baseColor.split(",").map(Number);
    var material = (0, index_js_1.createPBRMaterial)(name, shader, baseColor, parseFloat(options.metallic), parseFloat(options.roughness));
    console.log("PBR Material created: ".concat(material.id));
    console.log("  Batching Key: ".concat(material.batchingKey));
});
exports.materialCommand
    .command("batching-key")
    .description("Generate batching key for a material")
    .argument("<id>", "Material ID")
    .action(function (id) {
    var manager = index_js_1.MaterialManager.getInstance();
    var material = manager.find(id);
    if (material) {
        var key = (0, index_js_1.generateBatchingKey)(material);
        console.log("Batching Key: ".concat(key));
    }
    else {
        console.log("Material not found");
    }
});
exports.materialCommand
    .command("property-block")
    .description("Property block operations")
    .argument("<action>", "Action (create, set, get)")
    .action(function (action) {
    var block = new index_js_1.MaterialPropertyBlock();
    if (action === "create") {
        console.log("Property block created");
    }
    else if (action === "set") {
        block.setProperty("test", "float", 1.0);
        console.log("Property set");
    }
    else if (action === "get") {
        var prop = block.getProperty("test");
        console.log("Property: ".concat(JSON.stringify(prop)));
    }
});
exports.materialCommand
    .command("cache")
    .description("Material cache operations")
    .argument("<action>", "Action (stats, clear)")
    .action(function (action) {
    var cache = new index_js_1.MaterialCache();
    if (action === "stats") {
        var stats = cache.getStatistics();
        console.log("Cache Size: ".concat(stats.size));
        console.log("Total Access: ".concat(stats.totalAccess));
    }
    else if (action === "clear") {
        cache.clear();
        console.log("Cache cleared");
    }
});
exports.materialCommand
    .command("list")
    .description("List all materials")
    .action(function () {
    var manager = index_js_1.MaterialManager.getInstance();
    var materials = manager.list();
    console.log("Materials:");
    if (materials.length === 0) {
        console.log("  No materials");
    }
    else {
        for (var _i = 0, materials_1 = materials; _i < materials_1.length; _i++) {
            var material = materials_1[_i];
            console.log("  - ".concat(material.name, " (").concat(material.type, ") - ").concat(material.id));
        }
    }
});
exports.materialCommand
    .command("info")
    .description("Show material information")
    .argument("<id>", "Material ID")
    .action(function (id) {
    var manager = index_js_1.MaterialManager.getInstance();
    var material = manager.find(id);
    if (material) {
        console.log("Material Info:");
        console.log("  ID: ".concat(material.id));
        console.log("  Name: ".concat(material.name));
        console.log("  Type: ".concat(material.type));
        console.log("  Shader: ".concat(material.shader));
        console.log("  Enabled: ".concat(material.enabled));
        console.log("  Transparent: ".concat(material.transparent));
        if (material.pbr) {
            console.log("  PBR BaseColor: ".concat(material.pbr.baseColor.join(",")));
            console.log("  PBR Metallic: ".concat(material.pbr.metallic));
            console.log("  PBR Roughness: ".concat(material.pbr.roughness));
        }
        console.log("  Batching Key: ".concat(material.batchingKey || "N/A"));
    }
    else {
        console.log("Material not found");
    }
});
exports.materialCommand
    .command("validate")
    .description("Validate a material")
    .argument("<id>", "Material ID")
    .action(function (id) {
    var manager = index_js_1.MaterialManager.getInstance();
    var valid = manager.validate(id);
    console.log("Material valid: ".concat(valid));
});
exports.materialCommand
    .command("clone")
    .description("Clone a material")
    .argument("<id>", "Material ID")
    .action(function (id) {
    var manager = index_js_1.MaterialManager.getInstance();
    var cloned = manager.clone(id);
    if (cloned) {
        console.log("Material cloned: ".concat(cloned.id));
    }
    else {
        console.log("Failed to clone material");
    }
});
exports.materialCommand
    .command("remove")
    .description("Remove a material")
    .argument("<id>", "Material ID")
    .action(function (id) {
    var manager = index_js_1.MaterialManager.getInstance();
    var removed = manager.destroy(id);
    console.log("Material removed: ".concat(removed));
});
