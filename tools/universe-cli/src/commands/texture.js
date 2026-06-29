"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.textureCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../texture/index.js");
exports.textureCommand = new commander_1.Command("texture");
exports.textureCommand
    .description("Texture management commands");
exports.textureCommand
    .command("import")
    .description("Import a texture")
    .argument("<path>", "Texture file path")
    .argument("<type>", "Texture type (Diffuse, Albedo, BaseColor, Normal, Height, Displacement, Specular, Metallic, Roughness, AO, Emission, Opacity, Mask, Noise, HDR, CubeMap, Volume, Array, Atlas, RenderTexture, Depth, Custom)")
    .action(function (path, type) {
    var manager = index_js_1.TextureManager.getInstance();
    manager.import(path, type).then(function (texture) {
        if (texture) {
            console.log("Texture imported: ".concat(texture.id));
        }
        else {
            console.log("Failed to import texture");
        }
    });
});
exports.textureCommand
    .command("export")
    .description("Export a texture")
    .argument("<id>", "Texture ID")
    .argument("<path>", "Export path")
    .action(function (id, path) {
    var manager = index_js_1.TextureManager.getInstance();
    manager.export(id, path).then(function (success) {
        console.log("Texture exported: ".concat(success));
    });
});
exports.textureCommand
    .command("compress")
    .description("Compress a texture")
    .argument("<id>", "Texture ID")
    .argument("<format>", "Compression format (none, bc1, bc2, bc3, bc4, bc5, bc6h, bc7, etc1, etc2, astc4x4, astc6x6, astc8x8, pvr)")
    .action(function (id, format) {
    var manager = index_js_1.TextureManager.getInstance();
    manager.compress(id, format).then(function (success) {
        console.log("Texture compressed: ".concat(success));
    });
});
exports.textureCommand
    .command("mipmap")
    .description("Mipmap operations")
    .argument("<action>", "Action (generate, count, size)")
    .argument("<width>", "Texture width")
    .argument("<height>", "Texture height")
    .action(function (action, width, height) {
    var w = parseInt(width);
    var h = parseInt(height);
    if (action === "generate") {
        var levels = index_js_1.TextureMipmapGenerator.generateMipmaps(w, h);
        console.log("Generated ".concat(levels.length, " mipmap levels"));
    }
    else if (action === "count") {
        var count = index_js_1.TextureMipmapGenerator.calculateMipmapCount(w, h);
        console.log("Mipmap count: ".concat(count));
    }
    else if (action === "size") {
        var size = index_js_1.TextureMipmapGenerator.getMipmapSize(w, 1);
        console.log("Mipmap size at level 1: ".concat(size));
    }
});
exports.textureCommand
    .command("compression")
    .description("Compression information")
    .argument("<action>", "Action (formats, ratio, estimate)")
    .argument("<width>", "Texture width")
    .argument("<height>", "Texture height")
    .argument("<format>", "Compression format")
    .action(function (action, width, height, format) {
    var w = parseInt(width);
    var h = parseInt(height);
    if (action === "formats") {
        var formats = index_js_1.TextureCompression.getSupportedFormats();
        console.log("Supported formats:");
        for (var _i = 0, formats_1 = formats; _i < formats_1.length; _i++) {
            var fmt = formats_1[_i];
            console.log("  - ".concat(fmt));
        }
    }
    else if (action === "ratio") {
        var ratio = index_js_1.TextureCompression.getCompressionRatio(format);
        console.log("Compression ratio: ".concat(ratio, ":1"));
    }
    else if (action === "estimate") {
        var size = index_js_1.TextureCompression.estimateCompressedSize(w, h, format);
        console.log("Estimated compressed size: ".concat(size, " bytes"));
    }
});
exports.textureCommand
    .command("upload")
    .description("GPU upload operations")
    .argument("<action>", "Action (status)")
    .argument("<id>", "Texture ID")
    .action(function (action, id) {
    var uploader = new index_js_1.TextureGPUUploader();
    if (action === "status") {
        var status_1 = uploader.getUploadStatus(id);
        console.log("Upload status: ".concat((status_1 === null || status_1 === void 0 ? void 0 : status_1.status) || "Not found"));
    }
});
exports.textureCommand
    .command("streaming")
    .description("Streaming operations")
    .argument("<action>", "Action (budget)")
    .argument("<value>", "Memory budget in MB")
    .action(function (action, value) {
    var manager = index_js_1.TextureManager.getInstance();
    if (action === "budget") {
        manager.streaming.setMemoryBudget(parseInt(value));
        console.log("Memory budget set to ".concat(value, " MB"));
    }
});
exports.textureCommand
    .command("atlas")
    .description("Create texture atlas")
    .argument("<ids>", "Comma-separated texture IDs")
    .action(function (ids) {
    var manager = index_js_1.TextureManager.getInstance();
    var textureIds = ids.split(",");
    manager.createAtlas(textureIds).then(function (atlas) {
        if (atlas) {
            console.log("Atlas created: ".concat(atlas.id));
        }
        else {
            console.log("Failed to create atlas");
        }
    });
});
exports.textureCommand
    .command("list")
    .description("List all textures")
    .action(function () {
    var manager = index_js_1.TextureManager.getInstance();
    var textures = manager.list();
    console.log("Textures:");
    if (textures.length === 0) {
        console.log("  No textures");
    }
    else {
        for (var _i = 0, textures_1 = textures; _i < textures_1.length; _i++) {
            var texture = textures_1[_i];
            console.log("  - ".concat(texture.name, " (").concat(texture.type, ") - ").concat(texture.id));
        }
    }
});
exports.textureCommand
    .command("info")
    .description("Show texture information")
    .argument("<id>", "Texture ID")
    .action(function (id) {
    var manager = index_js_1.TextureManager.getInstance();
    var texture = manager.find(id);
    if (texture) {
        console.log("Texture Info:");
        console.log("  ID: ".concat(texture.id));
        console.log("  Name: ".concat(texture.name));
        console.log("  Type: ".concat(texture.type));
        console.log("  Format: ".concat(texture.format));
        console.log("  Size: ".concat(texture.width, "x").concat(texture.height));
        console.log("  Mipmaps: ".concat(texture.mipmaps));
        console.log("  Streaming: ".concat(texture.streaming));
    }
    else {
        console.log("Texture not found");
    }
});
exports.textureCommand
    .command("validate")
    .description("Validate a texture")
    .argument("<id>", "Texture ID")
    .action(function (id) {
    var manager = index_js_1.TextureManager.getInstance();
    var valid = manager.validate(id);
    console.log("Texture valid: ".concat(valid));
});
