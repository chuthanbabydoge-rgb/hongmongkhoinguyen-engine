"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageLockManager = void 0;
var PackageLockManager = /** @class */ (function () {
    function PackageLockManager() {
    }
    PackageLockManager.create = function () {
        return {
            lockfileVersion: 1,
            packages: {}
        };
    };
    PackageLockManager.addPackage = function (lock, name, entry) {
        lock.packages[name] = entry;
    };
    PackageLockManager.removePackage = function (lock, name) {
        delete lock.packages[name];
    };
    PackageLockManager.getPackage = function (lock, name) {
        return lock.packages[name];
    };
    PackageLockManager.hasPackage = function (lock, name) {
        return name in lock.packages;
    };
    PackageLockManager.stringify = function (lock) {
        return JSON.stringify(lock, null, 2);
    };
    PackageLockManager.parse = function (content) {
        return JSON.parse(content);
    };
    return PackageLockManager;
}());
exports.PackageLockManager = PackageLockManager;
