"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialFactory = void 0;
var Material_js_1 = require("./Material.js");
var MaterialFactory = /** @class */ (function () {
    function MaterialFactory() {
    }
    MaterialFactory.prototype.create = function (name, type) {
        return {
            id: (0, Material_js_1.createMaterialId)(),
            name: name,
            type: type,
            shader: this.getDefaultShader(type),
            parameters: this.getDefaultParameters(type),
            textures: {},
            enabled: true,
            doubleSided: false,
            transparent: type === "Transparent" || type === "Water" || type === "UI"
        };
    };
    MaterialFactory.prototype.clone = function (material) {
        return __assign(__assign({}, material), { id: (0, Material_js_1.createMaterialId)(), parameters: __assign({}, material.parameters), textures: __assign({}, material.textures) });
    };
    MaterialFactory.prototype.destroy = function (material) {
        // Cleanup if needed
    };
    MaterialFactory.prototype.getDefaultShader = function (type) {
        switch (type) {
            case "PBR":
                return "StandardPBR";
            case "Unlit":
                return "Unlit";
            case "Toon":
                return "Toon";
            case "Transparent":
                return "Transparent";
            default:
                return "Standard";
        }
    };
    MaterialFactory.prototype.getDefaultParameters = function (type) {
        var base = {
            baseColor: [1, 1, 1, 1],
            metallic: 0,
            roughness: 0.5,
            smoothness: 0.5,
            specular: [1, 1, 1],
            emission: [0, 0, 0],
            normalScale: 1,
            occlusion: 1,
            alpha: 1,
            cutoff: 0.5,
            tiling: [1, 1],
            offset: [0, 0]
        };
        if (type === "Unlit") {
            return __assign(__assign({}, base), { color: [1, 1, 1, 1] });
        }
        return base;
    };
    return MaterialFactory;
}());
exports.MaterialFactory = MaterialFactory;
