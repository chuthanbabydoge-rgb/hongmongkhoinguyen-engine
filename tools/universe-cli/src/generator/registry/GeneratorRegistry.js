"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneratorRegistry = void 0;
var GeneratorRegistry = /** @class */ (function () {
    function GeneratorRegistry() {
        this.generators = new Map();
    }
    GeneratorRegistry.prototype.register = function (generator) {
        this.generators.set(generator.type, generator);
    };
    GeneratorRegistry.prototype.get = function (type) {
        return this.generators.get(type);
    };
    GeneratorRegistry.prototype.run = function (type, name) {
        var generator = this.get(type);
        if (!generator) {
            throw new Error("Generator \"".concat(type, "\" not found."));
        }
        generator.generate(name);
    };
    return GeneratorRegistry;
}());
exports.GeneratorRegistry = GeneratorRegistry;
