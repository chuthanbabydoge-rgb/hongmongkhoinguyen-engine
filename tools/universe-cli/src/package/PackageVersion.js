"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageVersion = void 0;
var PackageVersion = /** @class */ (function () {
    function PackageVersion() {
    }
    PackageVersion.parse = function (version) {
        var match = version.match(/^(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/);
        if (!match) {
            throw new Error("Invalid version format: ".concat(version));
        }
        return {
            major: parseInt(match[1], 10),
            minor: parseInt(match[2], 10),
            patch: parseInt(match[3], 10),
            prerelease: match[4]
        };
    };
    PackageVersion.format = function (version) {
        var base = "".concat(version.major, ".").concat(version.minor, ".").concat(version.patch);
        return version.prerelease ? "".concat(base, "-").concat(version.prerelease) : base;
    };
    PackageVersion.satisfies = function (version, range) {
        var v = this.parse(version);
        var r = this.parseRange(range);
        if (r.exact) {
            return version === r.exact;
        }
        if (r.minVersion) {
            var min = this.parse(r.minVersion);
            if (v.major < min.major)
                return false;
            if (v.major === min.major && v.minor < min.minor)
                return false;
            if (v.major === min.major && v.minor === min.minor && v.patch < min.patch)
                return false;
        }
        if (r.maxVersion) {
            var max = this.parse(r.maxVersion);
            if (v.major > max.major)
                return false;
            if (v.major === max.major && v.minor > max.minor)
                return false;
            if (v.major === max.major && v.minor === max.minor && v.patch > max.patch)
                return false;
        }
        return true;
    };
    PackageVersion.compare = function (a, b) {
        var va = this.parse(a);
        var vb = this.parse(b);
        if (va.major !== vb.major)
            return va.major - vb.major;
        if (va.minor !== vb.minor)
            return va.minor - vb.minor;
        if (va.patch !== vb.patch)
            return va.patch - vb.patch;
        return 0;
    };
    PackageVersion.parseRange = function (range) {
        if (range.startsWith("^")) {
            var version = range.slice(1);
            var parsed = this.parse(version);
            return {
                minVersion: version,
                maxVersion: "".concat(parsed.major + 1, ".0.0")
            };
        }
        if (range.startsWith("~")) {
            var version = range.slice(1);
            var parsed = this.parse(version);
            return {
                minVersion: version,
                maxVersion: "".concat(parsed.major, ".").concat(parsed.minor + 1, ".0")
            };
        }
        if (range.startsWith(">=")) {
            return { minVersion: range.slice(2) };
        }
        if (range.startsWith("<=")) {
            return { maxVersion: range.slice(2) };
        }
        if (range.startsWith(">")) {
            var parsed = this.parse(range.slice(1));
            return { minVersion: "".concat(parsed.major, ".").concat(parsed.minor, ".").concat(parsed.patch + 1) };
        }
        if (range.startsWith("<")) {
            return { maxVersion: range.slice(1) };
        }
        return { exact: range };
    };
    return PackageVersion;
}());
exports.PackageVersion = PackageVersion;
