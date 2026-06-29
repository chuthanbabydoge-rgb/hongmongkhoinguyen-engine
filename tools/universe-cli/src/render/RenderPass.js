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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresentPass = exports.DebugPass = exports.UIPass = exports.PostProcessPass = exports.ParticlePass = exports.TransparentPass = exports.SkyboxPass = exports.OpaquePass = exports.DepthPass = exports.ShadowPass = exports.BaseRenderPass = void 0;
var BaseRenderPass = /** @class */ (function () {
    function BaseRenderPass(id, name, type, priority) {
        if (priority === void 0) { priority = 0; }
        this.id = id;
        this.name = name;
        this.type = type;
        this.enabled = true;
        this.priority = priority;
        this.inputs = [];
        this.outputs = [];
    }
    BaseRenderPass.prototype.execute = function () {
        // Override in subclasses
    };
    BaseRenderPass.prototype.setup = function () {
        // Override in subclasses
    };
    BaseRenderPass.prototype.cleanup = function () {
        // Override in subclasses
    };
    return BaseRenderPass;
}());
exports.BaseRenderPass = BaseRenderPass;
var ShadowPass = /** @class */ (function (_super) {
    __extends(ShadowPass, _super);
    function ShadowPass(id) {
        if (id === void 0) { id = "shadow_pass"; }
        return _super.call(this, id, "Shadow Pass", "Shadow", 100) || this;
    }
    ShadowPass.prototype.execute = function () {
        // Shadow rendering logic
    };
    return ShadowPass;
}(BaseRenderPass));
exports.ShadowPass = ShadowPass;
var DepthPass = /** @class */ (function (_super) {
    __extends(DepthPass, _super);
    function DepthPass(id) {
        if (id === void 0) { id = "depth_pass"; }
        return _super.call(this, id, "Depth PrePass", "DepthPrePass", 90) || this;
    }
    DepthPass.prototype.execute = function () {
        // Depth pre-pass logic
    };
    return DepthPass;
}(BaseRenderPass));
exports.DepthPass = DepthPass;
var OpaquePass = /** @class */ (function (_super) {
    __extends(OpaquePass, _super);
    function OpaquePass(id) {
        if (id === void 0) { id = "opaque_pass"; }
        return _super.call(this, id, "Opaque Pass", "Opaque", 80) || this;
    }
    OpaquePass.prototype.execute = function () {
        // Opaque rendering logic
    };
    return OpaquePass;
}(BaseRenderPass));
exports.OpaquePass = OpaquePass;
var SkyboxPass = /** @class */ (function (_super) {
    __extends(SkyboxPass, _super);
    function SkyboxPass(id) {
        if (id === void 0) { id = "skybox_pass"; }
        return _super.call(this, id, "Skybox Pass", "Skybox", 70) || this;
    }
    SkyboxPass.prototype.execute = function () {
        // Skybox rendering logic
    };
    return SkyboxPass;
}(BaseRenderPass));
exports.SkyboxPass = SkyboxPass;
var TransparentPass = /** @class */ (function (_super) {
    __extends(TransparentPass, _super);
    function TransparentPass(id) {
        if (id === void 0) { id = "transparent_pass"; }
        return _super.call(this, id, "Transparent Pass", "Transparent", 60) || this;
    }
    TransparentPass.prototype.execute = function () {
        // Transparent rendering logic
    };
    return TransparentPass;
}(BaseRenderPass));
exports.TransparentPass = TransparentPass;
var ParticlePass = /** @class */ (function (_super) {
    __extends(ParticlePass, _super);
    function ParticlePass(id) {
        if (id === void 0) { id = "particle_pass"; }
        return _super.call(this, id, "Particle Pass", "Particle", 50) || this;
    }
    ParticlePass.prototype.execute = function () {
        // Particle rendering logic
    };
    return ParticlePass;
}(BaseRenderPass));
exports.ParticlePass = ParticlePass;
var PostProcessPass = /** @class */ (function (_super) {
    __extends(PostProcessPass, _super);
    function PostProcessPass(id) {
        if (id === void 0) { id = "postprocess_pass"; }
        return _super.call(this, id, "PostProcess Pass", "PostProcess", 40) || this;
    }
    PostProcessPass.prototype.execute = function () {
        // Post-processing logic
    };
    return PostProcessPass;
}(BaseRenderPass));
exports.PostProcessPass = PostProcessPass;
var UIPass = /** @class */ (function (_super) {
    __extends(UIPass, _super);
    function UIPass(id) {
        if (id === void 0) { id = "ui_pass"; }
        return _super.call(this, id, "UI Pass", "UI", 30) || this;
    }
    UIPass.prototype.execute = function () {
        // UI rendering logic
    };
    return UIPass;
}(BaseRenderPass));
exports.UIPass = UIPass;
var DebugPass = /** @class */ (function (_super) {
    __extends(DebugPass, _super);
    function DebugPass(id) {
        if (id === void 0) { id = "debug_pass"; }
        return _super.call(this, id, "Debug Pass", "Debug", 20) || this;
    }
    DebugPass.prototype.execute = function () {
        // Debug rendering logic
    };
    return DebugPass;
}(BaseRenderPass));
exports.DebugPass = DebugPass;
var PresentPass = /** @class */ (function (_super) {
    __extends(PresentPass, _super);
    function PresentPass(id) {
        if (id === void 0) { id = "present_pass"; }
        return _super.call(this, id, "Present Pass", "Present", 10) || this;
    }
    PresentPass.prototype.execute = function () {
        // Present logic
    };
    return PresentPass;
}(BaseRenderPass));
exports.PresentPass = PresentPass;
