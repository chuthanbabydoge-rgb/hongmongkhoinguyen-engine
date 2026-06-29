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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityBuilder = void 0;
var EntityBuilder = /** @class */ (function () {
    function EntityBuilder() {
        this.metadata = {};
        this.transform = {};
        this.components = [];
        this.customData = {};
    }
    EntityBuilder.prototype.setId = function (id) {
        this.metadata.id = id;
        return this;
    };
    EntityBuilder.prototype.setUUID = function (uuid) {
        this.metadata.uuid = uuid;
        return this;
    };
    EntityBuilder.prototype.setName = function (name) {
        this.metadata.name = name;
        return this;
    };
    EntityBuilder.prototype.setDisplayName = function (displayName) {
        this.metadata.displayName = displayName;
        return this;
    };
    EntityBuilder.prototype.setType = function (type) {
        this.metadata.type = type;
        return this;
    };
    EntityBuilder.prototype.setEnabled = function (enabled) {
        this.metadata.enabled = enabled;
        return this;
    };
    EntityBuilder.prototype.setActive = function (active) {
        this.metadata.active = active;
        return this;
    };
    EntityBuilder.prototype.setLayer = function (layer) {
        this.metadata.layer = layer;
        return this;
    };
    EntityBuilder.prototype.setTags = function (tags) {
        this.metadata.tags = tags;
        return this;
    };
    EntityBuilder.prototype.setTransform = function (transform) {
        this.transform = transform;
        return this;
    };
    EntityBuilder.prototype.addComponent = function (component) {
        this.components.push(component);
        return this;
    };
    EntityBuilder.prototype.setCustomData = function (key, value) {
        this.customData[key] = value;
        return this;
    };
    EntityBuilder.prototype.createEmptyEntity = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var now = new Date().toISOString();
        return {
            id: (_a = this.metadata.id) !== null && _a !== void 0 ? _a : "untitled",
            uuid: (_b = this.metadata.uuid) !== null && _b !== void 0 ? _b : "",
            name: (_c = this.metadata.name) !== null && _c !== void 0 ? _c : "Untitled Entity",
            displayName: (_d = this.metadata.displayName) !== null && _d !== void 0 ? _d : "Untitled Entity",
            type: (_e = this.metadata.type) !== null && _e !== void 0 ? _e : "custom",
            enabled: (_f = this.metadata.enabled) !== null && _f !== void 0 ? _f : true,
            active: (_g = this.metadata.active) !== null && _g !== void 0 ? _g : true,
            layer: (_h = this.metadata.layer) !== null && _h !== void 0 ? _h : "default",
            tags: (_j = this.metadata.tags) !== null && _j !== void 0 ? _j : [],
            createdAt: now,
            updatedAt: now,
            metadata: this.customData,
            components: this.components,
            children: [],
            parent: null,
            transform: this.transform,
            validate: function () {
                return !!this.id && !!this.uuid && !!this.name && !!this.displayName;
            },
            save: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            },
            load: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            }
        };
    };
    EntityBuilder.prototype.createFromTemplate = function (template) {
        var _a;
        var now = new Date().toISOString();
        return {
            id: template.id,
            uuid: template.uuid,
            name: template.name,
            displayName: template.displayName,
            type: template.type,
            enabled: template.enabled,
            active: template.active,
            layer: template.layer,
            tags: template.tags,
            createdAt: now,
            updatedAt: now,
            metadata: (_a = template.metadata) !== null && _a !== void 0 ? _a : {},
            components: [],
            children: [],
            parent: null,
            transform: template.transform,
            validate: function () {
                return !!this.id && !!this.uuid && !!this.name && !!this.displayName;
            },
            save: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            },
            load: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            }
        };
    };
    EntityBuilder.prototype.cloneEntity = function (entity) {
        var now = new Date().toISOString();
        return __assign(__assign({}, entity), { id: "".concat(entity.id, "_clone"), uuid: "", name: "".concat(entity.name, " (Clone)"), displayName: "".concat(entity.displayName, " (Clone)"), createdAt: now, updatedAt: now, validate: function () {
                return !!this.id && !!this.uuid && !!this.name && !!this.displayName;
            }, save: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            }, load: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            } });
    };
    return EntityBuilder;
}());
exports.EntityBuilder = EntityBuilder;
