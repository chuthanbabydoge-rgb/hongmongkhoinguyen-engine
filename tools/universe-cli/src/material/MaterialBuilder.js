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
exports.MaterialBuilder = void 0;
var MaterialFactory_js_1 = require("./MaterialFactory.js");
var MaterialBuilder = /** @class */ (function () {
    function MaterialBuilder() {
        this.factory = new MaterialFactory_js_1.MaterialFactory();
        this.material = null;
        this.reset();
    }
    MaterialBuilder.prototype.reset = function () {
        this.material = null;
    };
    MaterialBuilder.prototype.setName = function (name) {
        if (this.material) {
            this.material.name = name;
        }
        return this;
    };
    MaterialBuilder.prototype.setType = function (type) {
        if (this.material) {
            this.material.type = type;
            this.material.shader = this.factory.getDefaultShader(type);
        }
        return this;
    };
    MaterialBuilder.prototype.setShader = function (shader) {
        if (this.material) {
            this.material.shader = shader;
        }
        return this;
    };
    MaterialBuilder.prototype.setParameter = function (key, value) {
        if (this.material) {
            this.material.parameters[key] = value;
        }
        return this;
    };
    MaterialBuilder.prototype.setParameters = function (parameters) {
        if (this.material) {
            this.material.parameters = __assign(__assign({}, this.material.parameters), parameters);
        }
        return this;
    };
    MaterialBuilder.prototype.setTexture = function (key, textureId) {
        if (this.material) {
            this.material.textures[key] = textureId;
        }
        return this;
    };
    MaterialBuilder.prototype.setTextures = function (textures) {
        if (this.material) {
            this.material.textures = __assign(__assign({}, this.material.textures), textures);
        }
        return this;
    };
    MaterialBuilder.prototype.setEnabled = function (enabled) {
        if (this.material) {
            this.material.enabled = enabled;
        }
        return this;
    };
    MaterialBuilder.prototype.setDoubleSided = function (doubleSided) {
        if (this.material) {
            this.material.doubleSided = doubleSided;
        }
        return this;
    };
    MaterialBuilder.prototype.setTransparent = function (transparent) {
        if (this.material) {
            this.material.transparent = transparent;
        }
        return this;
    };
    MaterialBuilder.prototype.build = function (name, type) {
        this.material = this.factory.create(name, type);
        return this.material;
    };
    MaterialBuilder.prototype.getMaterial = function () {
        return this.material;
    };
    return MaterialBuilder;
}());
exports.MaterialBuilder = MaterialBuilder;
