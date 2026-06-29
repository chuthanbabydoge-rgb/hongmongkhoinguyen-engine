"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavigationRegion = exports.NavigationMesh = void 0;
var NavigationMesh = /** @class */ (function () {
    function NavigationMesh(id, name) {
        this.id = id;
        this.name = name;
        this.vertices = [];
        this.triangles = [];
        this.regions = [];
        this.enabled = true;
    }
    NavigationMesh.prototype.addVertex = function (vertex) {
        this.vertices.push(vertex);
    };
    NavigationMesh.prototype.removeVertex = function (index) {
        if (index >= 0 && index < this.vertices.length) {
            this.vertices.splice(index, 1);
        }
    };
    NavigationMesh.prototype.getVertex = function (index) {
        return this.vertices[index] || null;
    };
    NavigationMesh.prototype.getVertices = function () {
        return __spreadArray([], this.vertices, true);
    };
    NavigationMesh.prototype.addTriangle = function (v1, v2, v3) {
        this.triangles.push([v1, v2, v3]);
    };
    NavigationMesh.prototype.removeTriangle = function (index) {
        if (index >= 0 && index < this.triangles.length) {
            this.triangles.splice(index, 1);
        }
    };
    NavigationMesh.prototype.getTriangle = function (index) {
        return this.triangles[index] || null;
    };
    NavigationMesh.prototype.getTriangles = function () {
        return __spreadArray([], this.triangles, true);
    };
    NavigationMesh.prototype.addRegion = function (region) {
        this.regions.push(region);
    };
    NavigationMesh.prototype.removeRegion = function (region) {
        var index = this.regions.indexOf(region);
        if (index > -1) {
            this.regions.splice(index, 1);
        }
    };
    NavigationMesh.prototype.getRegions = function () {
        return __spreadArray([], this.regions, true);
    };
    NavigationMesh.prototype.findNearestVertex = function (position) {
        var nearestIndex = -1;
        var nearestDistance = Infinity;
        for (var i = 0; i < this.vertices.length; i++) {
            var vertex = this.vertices[i];
            var distance = this.calculateDistance(position, vertex);
            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = i;
            }
        }
        return nearestIndex;
    };
    NavigationMesh.prototype.findContainingTriangle = function (position) {
        for (var _i = 0, _a = this.triangles; _i < _a.length; _i++) {
            var triangle = _a[_i];
            if (this.isPointInTriangle(position, triangle)) {
                return triangle;
            }
        }
        return null;
    };
    NavigationMesh.prototype.isPointInTriangle = function (point, triangle) {
        var v0 = this.vertices[triangle[0]];
        var v1 = this.vertices[triangle[1]];
        var v2 = this.vertices[triangle[2]];
        var area = this.calculateTriangleArea(v0, v1, v2);
        var area1 = this.calculateTriangleArea(point, v1, v2);
        var area2 = this.calculateTriangleArea(v0, point, v2);
        var area3 = this.calculateTriangleArea(v0, v1, point);
        return Math.abs(area - (area1 + area2 + area3)) < 0.001;
    };
    NavigationMesh.prototype.calculateTriangleArea = function (a, b, c) {
        var ab = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
        var ac = { x: c.x - a.x, y: c.y - a.y, z: c.z - a.z };
        var cross = {
            x: ab.y * ac.z - ab.z * ac.y,
            y: ab.z * ac.x - ab.x * ac.z,
            z: ab.x * ac.y - ab.y * ac.x
        };
        return 0.5 * Math.sqrt(cross.x * cross.x + cross.y * cross.y + cross.z * cross.z);
    };
    NavigationMesh.prototype.calculateDistance = function (a, b) {
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var dz = a.z - b.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    NavigationMesh.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    NavigationMesh.prototype.isEnabled = function () {
        return this.enabled;
    };
    NavigationMesh.prototype.clone = function () {
        var clone = new NavigationMesh(this.id, this.name);
        clone.vertices = __spreadArray([], this.vertices, true);
        clone.triangles = __spreadArray([], this.triangles, true);
        clone.regions = this.regions.map(function (r) { return r.clone(); });
        clone.enabled = this.enabled;
        return clone;
    };
    return NavigationMesh;
}());
exports.NavigationMesh = NavigationMesh;
var NavigationRegion = /** @class */ (function () {
    function NavigationRegion(id, name, cost) {
        if (cost === void 0) { cost = 1; }
        this.id = id;
        this.name = name;
        this.triangleIndices = [];
        this.cost = cost;
    }
    NavigationRegion.prototype.addTriangleIndex = function (index) {
        this.triangleIndices.push(index);
    };
    NavigationRegion.prototype.removeTriangleIndex = function (index) {
        var idx = this.triangleIndices.indexOf(index);
        if (idx > -1) {
            this.triangleIndices.splice(idx, 1);
        }
    };
    NavigationRegion.prototype.getTriangleIndices = function () {
        return __spreadArray([], this.triangleIndices, true);
    };
    NavigationRegion.prototype.setCost = function (cost) {
        this.cost = Math.max(0, cost);
    };
    NavigationRegion.prototype.getCost = function () {
        return this.cost;
    };
    NavigationRegion.prototype.clone = function () {
        var clone = new NavigationRegion(this.id, this.name, this.cost);
        clone.triangleIndices = __spreadArray([], this.triangleIndices, true);
        return clone;
    };
    return NavigationRegion;
}());
exports.NavigationRegion = NavigationRegion;
