"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMaterialId = createMaterialId;
exports.generateBatchingKey = generateBatchingKey;
exports.createPBRMaterial = createPBRMaterial;
function createMaterialId() {
    return "material_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
}
function generateBatchingKey(material) {
    var parts = [
        material.shader,
        material.type,
        material.transparent ? "trans" : "opaque",
        material.doubleSided ? "double" : "single"
    ];
    var textureKeys = Object.keys(material.textures).sort();
    for (var _i = 0, textureKeys_1 = textureKeys; _i < textureKeys_1.length; _i++) {
        var key = textureKeys_1[_i];
        parts.push("".concat(key, ":").concat(material.textures[key]));
    }
    var paramKeys = Object.keys(material.parameters).sort();
    for (var _a = 0, paramKeys_1 = paramKeys; _a < paramKeys_1.length; _a++) {
        var key = paramKeys_1[_a];
        parts.push("".concat(key, ":").concat(String(material.parameters[key])));
    }
    return parts.join("|");
}
function createPBRMaterial(name, shader, baseColor, metallic, roughness) {
    if (baseColor === void 0) { baseColor = [1, 1, 1, 1]; }
    if (metallic === void 0) { metallic = 0; }
    if (roughness === void 0) { roughness = 0.5; }
    var material = {
        id: createMaterialId(),
        name: name,
        type: "PBR",
        shader: shader,
        parameters: {},
        textures: {},
        pbr: {
            baseColor: baseColor,
            metallic: metallic,
            roughness: roughness
        },
        enabled: true,
        doubleSided: false,
        transparent: baseColor[3] < 1
    };
    material.batchingKey = generateBatchingKey(material);
    return material;
}
