"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationRegistry = void 0;
var AnimationRegistry = /** @class */ (function () {
    function AnimationRegistry() {
        this.animations = new Map();
        this.clips = new Map();
        this.skeletons = new Map();
        this.avatars = new Map();
        this.controllers = new Map();
    }
    AnimationRegistry.getInstance = function () {
        if (!AnimationRegistry.instance) {
            AnimationRegistry.instance = new AnimationRegistry();
        }
        return AnimationRegistry.instance;
    };
    AnimationRegistry.prototype.registerAnimation = function (animation) {
        this.animations.set(animation.id, animation);
    };
    AnimationRegistry.prototype.unregisterAnimation = function (id) {
        this.animations.delete(id);
    };
    AnimationRegistry.prototype.getAnimation = function (id) {
        return this.animations.get(id);
    };
    AnimationRegistry.prototype.getAllAnimations = function () {
        return Array.from(this.animations.values());
    };
    AnimationRegistry.prototype.registerClip = function (clip) {
        this.clips.set(clip.id, clip);
    };
    AnimationRegistry.prototype.unregisterClip = function (id) {
        this.clips.delete(id);
    };
    AnimationRegistry.prototype.getClip = function (id) {
        return this.clips.get(id);
    };
    AnimationRegistry.prototype.getAllClips = function () {
        return Array.from(this.clips.values());
    };
    AnimationRegistry.prototype.registerSkeleton = function (skeleton) {
        this.skeletons.set(skeleton.getName(), skeleton);
    };
    AnimationRegistry.prototype.unregisterSkeleton = function (name) {
        this.skeletons.delete(name);
    };
    AnimationRegistry.prototype.getSkeleton = function (name) {
        return this.skeletons.get(name);
    };
    AnimationRegistry.prototype.getAllSkeletons = function () {
        return Array.from(this.skeletons.values());
    };
    AnimationRegistry.prototype.registerAvatar = function (avatar) {
        this.avatars.set(avatar.getName(), avatar);
    };
    AnimationRegistry.prototype.unregisterAvatar = function (name) {
        this.avatars.delete(name);
    };
    AnimationRegistry.prototype.getAvatar = function (name) {
        return this.avatars.get(name);
    };
    AnimationRegistry.prototype.getAllAvatars = function () {
        return Array.from(this.avatars.values());
    };
    AnimationRegistry.prototype.registerController = function (controller) {
        var name = "controller_" + Date.now();
        this.controllers.set(name, controller);
    };
    AnimationRegistry.prototype.unregisterController = function (name) {
        this.controllers.delete(name);
    };
    AnimationRegistry.prototype.getController = function (name) {
        return this.controllers.get(name);
    };
    AnimationRegistry.prototype.getAllControllers = function () {
        return Array.from(this.controllers.values());
    };
    AnimationRegistry.prototype.clear = function () {
        this.animations.clear();
        this.clips.clear();
        this.skeletons.clear();
        this.avatars.clear();
        this.controllers.clear();
    };
    AnimationRegistry.prototype.getStatistics = function () {
        return {
            animationCount: this.animations.size,
            clipCount: this.clips.size,
            skeletonCount: this.skeletons.size,
            avatarCount: this.avatars.size,
            controllerCount: this.controllers.size
        };
    };
    return AnimationRegistry;
}());
exports.AnimationRegistry = AnimationRegistry;
