"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderFeatureManager = exports.MotionBlurFeature = exports.TAAFeature = exports.ShadowFeature = exports.SSAOFeature = exports.BloomFeature = void 0;
var BloomFeature = /** @class */ (function () {
    function BloomFeature() {
        this.id = "bloom";
        this.name = "Bloom";
        this.enabled = true;
        this.priority = 100;
    }
    BloomFeature.prototype.setup = function () {
        // Setup bloom resources
    };
    BloomFeature.prototype.execute = function () {
        if (this.enabled) {
            // Execute bloom pass
        }
    };
    BloomFeature.prototype.cleanup = function () {
        // Cleanup bloom resources
    };
    return BloomFeature;
}());
exports.BloomFeature = BloomFeature;
var SSAOFeature = /** @class */ (function () {
    function SSAOFeature() {
        this.id = "ssao";
        this.name = "Screen Space Ambient Occlusion";
        this.enabled = true;
        this.priority = 90;
    }
    SSAOFeature.prototype.setup = function () {
        // Setup SSAO resources
    };
    SSAOFeature.prototype.execute = function () {
        if (this.enabled) {
            // Execute SSAO pass
        }
    };
    SSAOFeature.prototype.cleanup = function () {
        // Cleanup SSAO resources
    };
    return SSAOFeature;
}());
exports.SSAOFeature = SSAOFeature;
var ShadowFeature = /** @class */ (function () {
    function ShadowFeature() {
        this.id = "shadow";
        this.name = "Shadow Mapping";
        this.enabled = true;
        this.priority = 80;
    }
    ShadowFeature.prototype.setup = function () {
        // Setup shadow resources
    };
    ShadowFeature.prototype.execute = function () {
        if (this.enabled) {
            // Execute shadow pass
        }
    };
    ShadowFeature.prototype.cleanup = function () {
        // Cleanup shadow resources
    };
    return ShadowFeature;
}());
exports.ShadowFeature = ShadowFeature;
var TAAFeature = /** @class */ (function () {
    function TAAFeature() {
        this.id = "taa";
        this.name = "Temporal Anti-Aliasing";
        this.enabled = false;
        this.priority = 70;
    }
    TAAFeature.prototype.setup = function () {
        // Setup TAA resources
    };
    TAAFeature.prototype.execute = function () {
        if (this.enabled) {
            // Execute TAA pass
        }
    };
    TAAFeature.prototype.cleanup = function () {
        // Cleanup TAA resources
    };
    return TAAFeature;
}());
exports.TAAFeature = TAAFeature;
var MotionBlurFeature = /** @class */ (function () {
    function MotionBlurFeature() {
        this.id = "motionBlur";
        this.name = "Motion Blur";
        this.enabled = false;
        this.priority = 60;
    }
    MotionBlurFeature.prototype.setup = function () {
        // Setup motion blur resources
    };
    MotionBlurFeature.prototype.execute = function () {
        if (this.enabled) {
            // Execute motion blur pass
        }
    };
    MotionBlurFeature.prototype.cleanup = function () {
        // Cleanup motion blur resources
    };
    return MotionBlurFeature;
}());
exports.MotionBlurFeature = MotionBlurFeature;
var RenderFeatureManager = /** @class */ (function () {
    function RenderFeatureManager() {
        this.features = new Map();
    }
    RenderFeatureManager.prototype.register = function (feature) {
        this.features.set(feature.id, feature);
    };
    RenderFeatureManager.prototype.unregister = function (featureId) {
        return this.features.delete(featureId);
    };
    RenderFeatureManager.prototype.get = function (featureId) {
        return this.features.get(featureId);
    };
    RenderFeatureManager.prototype.list = function () {
        return Array.from(this.features.values());
    };
    RenderFeatureManager.prototype.enable = function (featureId) {
        var feature = this.features.get(featureId);
        if (feature) {
            feature.enabled = true;
            return true;
        }
        return false;
    };
    RenderFeatureManager.prototype.disable = function (featureId) {
        var feature = this.features.get(featureId);
        if (feature) {
            feature.enabled = false;
            return true;
        }
        return false;
    };
    RenderFeatureManager.prototype.setupAll = function () {
        for (var _i = 0, _a = this.features.values(); _i < _a.length; _i++) {
            var feature = _a[_i];
            feature.setup();
        }
    };
    RenderFeatureManager.prototype.executeAll = function () {
        var sorted = Array.from(this.features.values())
            .sort(function (a, b) { return b.priority - a.priority; });
        for (var _i = 0, sorted_1 = sorted; _i < sorted_1.length; _i++) {
            var feature = sorted_1[_i];
            if (feature.enabled) {
                feature.execute();
            }
        }
    };
    RenderFeatureManager.prototype.cleanupAll = function () {
        for (var _i = 0, _a = this.features.values(); _i < _a.length; _i++) {
            var feature = _a[_i];
            feature.cleanup();
        }
    };
    RenderFeatureManager.prototype.clear = function () {
        this.features.clear();
    };
    return RenderFeatureManager;
}());
exports.RenderFeatureManager = RenderFeatureManager;
