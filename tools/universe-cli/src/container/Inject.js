"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inject = Inject;
exports.getInjectionMetadata = getInjectionMetadata;
var injectionMetadata = new WeakMap();
function Inject(token) {
    return function (target, _propertyKey, parameterIndex) {
        var _a;
        var ctor = target;
        var metadata = (_a = injectionMetadata.get(ctor)) !== null && _a !== void 0 ? _a : new Map();
        metadata.set(parameterIndex, token);
        injectionMetadata.set(ctor, metadata);
    };
}
function getInjectionMetadata(target) {
    var _a;
    return (_a = injectionMetadata.get(target)) !== null && _a !== void 0 ? _a : new Map();
}
