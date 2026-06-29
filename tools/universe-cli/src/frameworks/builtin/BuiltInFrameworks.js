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
exports.BuiltInFrameworks = void 0;
var BaseFramework_js_1 = require("../BaseFramework.js");
var MmorpgFramework = /** @class */ (function (_super) {
    __extends(MmorpgFramework, _super);
    function MmorpgFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "mmorpg";
        _this.name = "MMORPG Framework";
        _this.description = "A full MMORPG framework composed of account, wallet, avatar, inventory, combat, quest, npc, chat, voice, analytics, and notification modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["mmorpg", "rpg", "game", "online"];
        _this.dependencies = [];
        _this.modules = ["account", "wallet", "avatar", "inventory", "combat", "quest", "npc", "chat", "voice", "analytics", "notification", "physics"];
        return _this;
    }
    return MmorpgFramework;
}(BaseFramework_js_1.BaseFramework));
var FpsFramework = /** @class */ (function (_super) {
    __extends(FpsFramework, _super);
    function FpsFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "fps";
        _this.name = "FPS Framework";
        _this.description = "A first-person shooter framework with account, avatar, combat, physics, and analytics modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["fps", "shooter", "action"];
        _this.dependencies = [];
        _this.modules = ["account", "avatar", "combat", "physics", "analytics"];
        return _this;
    }
    return FpsFramework;
}(BaseFramework_js_1.BaseFramework));
var SandboxFramework = /** @class */ (function (_super) {
    __extends(SandboxFramework, _super);
    function SandboxFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "sandbox";
        _this.name = "Sandbox Framework";
        _this.description = "A sandbox framework for open-world creation with inventory, physics, chat, and social modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["sandbox", "creative", "open-world"];
        _this.dependencies = [];
        _this.modules = ["account", "avatar", "inventory", "physics", "chat", "social", "analytics"];
        return _this;
    }
    return SandboxFramework;
}(BaseFramework_js_1.BaseFramework));
var SurvivalFramework = /** @class */ (function (_super) {
    __extends(SurvivalFramework, _super);
    function SurvivalFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "survival";
        _this.name = "Survival Framework";
        _this.description = "A survival framework with inventory, combat, quest, npc, and analytics modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["survival", "survive", "adventure"];
        _this.dependencies = [];
        _this.modules = ["account", "inventory", "combat", "quest", "npc", "analytics"];
        return _this;
    }
    return SurvivalFramework;
}(BaseFramework_js_1.BaseFramework));
var EducationFramework = /** @class */ (function (_super) {
    __extends(EducationFramework, _super);
    function EducationFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "education";
        _this.name = "Education Framework";
        _this.description = "An education framework with account, avatar, chat, analytics, and notification modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["education", "learning", "training"];
        _this.dependencies = [];
        _this.modules = ["account", "avatar", "chat", "analytics", "notification"];
        return _this;
    }
    return EducationFramework;
}(BaseFramework_js_1.BaseFramework));
var BusinessFramework = /** @class */ (function (_super) {
    __extends(BusinessFramework, _super);
    function BusinessFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "business";
        _this.name = "Business Framework";
        _this.description = "A business framework with account, wallet, analytics, notification, and social modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["business", "enterprise", "commerce"];
        _this.dependencies = [];
        _this.modules = ["account", "wallet", "analytics", "notification", "social"];
        return _this;
    }
    return BusinessFramework;
}(BaseFramework_js_1.BaseFramework));
var CreatorFramework = /** @class */ (function (_super) {
    __extends(CreatorFramework, _super);
    function CreatorFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "creator";
        _this.name = "Creator Framework";
        _this.description = "A creator framework for content creation with avatar, social, chat, and analytics modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["creator", "content", "social"];
        _this.dependencies = [];
        _this.modules = ["account", "avatar", "social", "chat", "analytics"];
        return _this;
    }
    return CreatorFramework;
}(BaseFramework_js_1.BaseFramework));
var SocialFramework = /** @class */ (function (_super) {
    __extends(SocialFramework, _super);
    function SocialFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "social";
        _this.name = "Social Framework";
        _this.description = "A social framework focused on chat, voice, social, analytics, and notification modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["social", "community"];
        _this.dependencies = [];
        _this.modules = ["account", "social", "chat", "voice", "analytics", "notification"];
        return _this;
    }
    return SocialFramework;
}(BaseFramework_js_1.BaseFramework));
var MetaverseFramework = /** @class */ (function (_super) {
    __extends(MetaverseFramework, _super);
    function MetaverseFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "metaverse";
        _this.name = "Metaverse Framework";
        _this.description = "A metaverse framework with avatar, physics, social, chat, voice, analytics, and xr modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["metaverse", "virtual", "xr"];
        _this.dependencies = [];
        _this.modules = ["account", "avatar", "physics", "social", "chat", "voice", "analytics", "xr"];
        return _this;
    }
    return MetaverseFramework;
}(BaseFramework_js_1.BaseFramework));
var DigitalUniverseFramework = /** @class */ (function (_super) {
    __extends(DigitalUniverseFramework, _super);
    function DigitalUniverseFramework() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "digital-universe";
        _this.name = "Digital Universe Framework";
        _this.description = "A digital universe framework with account, world, avatar, social, analytics, and xr modules.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.category = "framework";
        _this.tags = ["digital-universe", "universe", "virtual"];
        _this.dependencies = [];
        _this.modules = ["account", "avatar", "social", "analytics", "world", "xr"];
        return _this;
    }
    return DigitalUniverseFramework;
}(BaseFramework_js_1.BaseFramework));
exports.BuiltInFrameworks = [
    new MmorpgFramework(),
    new FpsFramework(),
    new SandboxFramework(),
    new SurvivalFramework(),
    new EducationFramework(),
    new BusinessFramework(),
    new CreatorFramework(),
    new SocialFramework(),
    new MetaverseFramework(),
    new DigitalUniverseFramework()
];
