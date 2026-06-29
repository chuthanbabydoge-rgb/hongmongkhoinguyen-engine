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
exports.CapsuleColliderBuilder = exports.SphereColliderBuilder = exports.BoxColliderBuilder = exports.ColliderBuilder = exports.ColliderType = void 0;
var Physics_js_1 = require("./Physics.js");
var ColliderType;
(function (ColliderType) {
    ColliderType["Box"] = "box";
    ColliderType["Sphere"] = "sphere";
    ColliderType["Capsule"] = "capsule";
    ColliderType["Mesh"] = "mesh";
    ColliderType["ConvexMesh"] = "convexMesh";
    ColliderType["Terrain"] = "terrain";
    ColliderType["Cylinder"] = "cylinder";
    ColliderType["Plane"] = "plane";
    ColliderType["Compound"] = "compound";
})(ColliderType || (exports.ColliderType = ColliderType = {}));
var ColliderBuilder = /** @class */ (function () {
    function ColliderBuilder() {
        this.collider = {
            type: ColliderType.Box,
            isTrigger: false,
            material: "default",
            layer: 0,
            offset: [0, 0, 0],
            bounds: [0, 0, 0, 1, 1, 1]
        };
    }
    ColliderBuilder.prototype.setType = function (type) {
        this.collider.type = type;
        return this;
    };
    ColliderBuilder.prototype.setTrigger = function (isTrigger) {
        this.collider.isTrigger = isTrigger;
        return this;
    };
    ColliderBuilder.prototype.setMaterial = function (material) {
        this.collider.material = material;
        return this;
    };
    ColliderBuilder.prototype.setLayer = function (layer) {
        this.collider.layer = layer;
        return this;
    };
    ColliderBuilder.prototype.setOffset = function (offset) {
        this.collider.offset = offset;
        return this;
    };
    ColliderBuilder.prototype.setBounds = function (bounds) {
        this.collider.bounds = bounds;
        return this;
    };
    ColliderBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            type: this.collider.type,
            isTrigger: this.collider.isTrigger,
            material: this.collider.material,
            layer: this.collider.layer,
            offset: this.collider.offset,
            bounds: this.collider.bounds
        };
    };
    return ColliderBuilder;
}());
exports.ColliderBuilder = ColliderBuilder;
var BoxColliderBuilder = /** @class */ (function (_super) {
    __extends(BoxColliderBuilder, _super);
    function BoxColliderBuilder() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.size = [1, 1, 1];
        return _this;
    }
    BoxColliderBuilder.prototype.setSize = function (size) {
        this.size = size;
        this.setType(ColliderType.Box);
        this.setBounds([
            -size[0] / 2, -size[1] / 2, -size[2] / 2,
            size[0] / 2, size[1] / 2, size[2] / 2
        ]);
        return this;
    };
    BoxColliderBuilder.prototype.build = function () {
        return _super.prototype.build.call(this);
    };
    return BoxColliderBuilder;
}(ColliderBuilder));
exports.BoxColliderBuilder = BoxColliderBuilder;
var SphereColliderBuilder = /** @class */ (function (_super) {
    __extends(SphereColliderBuilder, _super);
    function SphereColliderBuilder() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.radius = 0.5;
        return _this;
    }
    SphereColliderBuilder.prototype.setRadius = function (radius) {
        this.radius = radius;
        this.setType(ColliderType.Sphere);
        this.setBounds([
            -radius, -radius, -radius,
            radius, radius, radius
        ]);
        return this;
    };
    SphereColliderBuilder.prototype.build = function () {
        return _super.prototype.build.call(this);
    };
    return SphereColliderBuilder;
}(ColliderBuilder));
exports.SphereColliderBuilder = SphereColliderBuilder;
var CapsuleColliderBuilder = /** @class */ (function (_super) {
    __extends(CapsuleColliderBuilder, _super);
    function CapsuleColliderBuilder() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.radius = 0.5;
        _this.height = 1.0;
        return _this;
    }
    CapsuleColliderBuilder.prototype.setRadius = function (radius) {
        this.radius = radius;
        this.setType(ColliderType.Capsule);
        this.updateBounds();
        return this;
    };
    CapsuleColliderBuilder.prototype.setHeight = function (height) {
        this.height = height;
        this.updateBounds();
        return this;
    };
    CapsuleColliderBuilder.prototype.updateBounds = function () {
        this.setBounds([
            -this.radius, -(this.height / 2 + this.radius), -this.radius,
            this.radius, (this.height / 2 + this.radius), this.radius
        ]);
    };
    CapsuleColliderBuilder.prototype.build = function () {
        return _super.prototype.build.call(this);
    };
    return CapsuleColliderBuilder;
}(ColliderBuilder));
exports.CapsuleColliderBuilder = CapsuleColliderBuilder;
