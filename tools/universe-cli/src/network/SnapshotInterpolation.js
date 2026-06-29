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
exports.SnapshotInterpolation = void 0;
var SnapshotBuffer_js_1 = require("./SnapshotBuffer.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var SnapshotInterpolation = /** @class */ (function () {
    function SnapshotInterpolation() {
        this.enabled = false;
        this.interpolationDelay = 100;
        this.buffer = new SnapshotBuffer_js_1.SnapshotBuffer();
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    SnapshotInterpolation.prototype.enable = function () {
        this.enabled = true;
        this.logger.info("Snapshot interpolation enabled");
    };
    SnapshotInterpolation.prototype.disable = function () {
        this.enabled = false;
        this.logger.info("Snapshot interpolation disabled");
    };
    SnapshotInterpolation.prototype.isEnabled = function () {
        return this.enabled;
    };
    SnapshotInterpolation.prototype.addSnapshot = function (snapshot) {
        this.buffer.add(snapshot);
    };
    SnapshotInterpolation.prototype.interpolate = function (renderTime) {
        if (!this.enabled) {
            return null;
        }
        var targetTime = renderTime - this.interpolationDelay;
        var snapshots = this.buffer.getRange(0, targetTime);
        if (snapshots.length < 2) {
            return null;
        }
        var from = snapshots[snapshots.length - 2];
        var to = snapshots[snapshots.length - 1];
        var alpha = (targetTime - from.timestamp) / (to.timestamp - from.timestamp);
        return this.lerpSnapshots(from, to, alpha);
    };
    SnapshotInterpolation.prototype.lerpSnapshots = function (from, to, alpha) {
        var _this = this;
        var entities = from.entities.map(function (entity) {
            var toEntity = to.entities.find(function (e) { return e.id === entity.id; });
            if (!toEntity) {
                return entity;
            }
            return __assign(__assign({}, entity), { position: _this.lerpVector3(entity.position, toEntity.position, alpha), rotation: _this.slerpQuaternion(entity.rotation, toEntity.rotation, alpha), velocity: _this.lerpVector3(entity.velocity, toEntity.velocity, alpha), angularVelocity: _this.lerpVector3(entity.angularVelocity, toEntity.angularVelocity, alpha) });
        });
        return {
            id: from.id,
            tick: from.tick,
            timestamp: from.timestamp + (to.timestamp - from.timestamp) * alpha,
            entities: entities
        };
    };
    SnapshotInterpolation.prototype.lerpVector3 = function (a, b, t) {
        return [
            a[0] + (b[0] - a[0]) * t,
            a[1] + (b[1] - a[1]) * t,
            a[2] + (b[2] - a[2]) * t
        ];
    };
    SnapshotInterpolation.prototype.slerpQuaternion = function (a, b, t) {
        return [
            a[0] + (b[0] - a[0]) * t,
            a[1] + (b[1] - a[1]) * t,
            a[2] + (b[2] - a[2]) * t,
            a[3] + (b[3] - a[3]) * t
        ];
    };
    SnapshotInterpolation.prototype.tick = function (deltaTime) {
        // Cleanup old snapshots
    };
    return SnapshotInterpolation;
}());
exports.SnapshotInterpolation = SnapshotInterpolation;
