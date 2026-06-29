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
exports.Container = void 0;
var ContainerRegistry_js_1 = require("./ContainerRegistry.js");
var ContainerScope_js_1 = require("./ContainerScope.js");
var ContainerResolver_js_1 = require("./ContainerResolver.js");
var Inject_js_1 = require("./Inject.js");
var Container = /** @class */ (function () {
    function Container() {
        this.registry = new ContainerRegistry_js_1.ContainerRegistry();
        this.scopeManager = new ContainerScope_js_1.ContainerScopeManager();
        this.resolver = new ContainerResolver_js_1.ContainerResolver(this);
    }
    Container.prototype.register = function (key, lifetime, factory) {
        this.registry.register({ key: key, lifetime: lifetime, factory: factory });
    };
    Container.prototype.registerSingleton = function (key, factory) {
        this.register(key, "singleton", factory);
    };
    Container.prototype.registerScoped = function (key, factory) {
        this.register(key, "scoped", factory);
    };
    Container.prototype.registerTransient = function (key, factory) {
        this.register(key, "transient", factory);
    };
    Container.prototype.resolve = function (key, scope) {
        if (typeof key === "function") {
            return this.resolveConstructable(key, scope);
        }
        return this.resolver.resolve(key, scope);
    };
    Container.prototype.resolveAll = function (key) {
        return this.resolver.resolveMany(key);
    };
    Container.prototype.remove = function (key) {
        return this.registry.remove(key);
    };
    Container.prototype.has = function (key) {
        return this.registry.get(key) !== undefined;
    };
    Container.prototype.clear = function () {
        this.registry.clear();
        this.scopeManager.clear();
    };
    Container.prototype.resolveConstructable = function (ctor, scope) {
        var _a;
        var _this = this;
        if (this.has(ctor)) {
            return this.resolver.resolve(ctor, scope);
        }
        var metadata = (0, Inject_js_1.getInjectionMetadata)(ctor);
        var args = [];
        metadata.forEach(function (token, index) {
            args[index] = _this.resolve(token, scope);
        });
        var instance = new ((_a = ctor).bind.apply(_a, __spreadArray([void 0], args, false)))();
        return instance;
    };
    return Container;
}());
exports.Container = Container;
