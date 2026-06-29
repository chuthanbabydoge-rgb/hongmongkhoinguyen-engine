"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleControllerUtils = exports.WheelBuilder = exports.VehicleControllerBuilder = void 0;
var Physics_js_1 = require("./Physics.js");
var VehicleControllerBuilder = /** @class */ (function () {
    function VehicleControllerBuilder() {
        this.vehicle = {
            wheels: [],
            enginePower: 500.0,
            maxSpeed: 50.0,
            brakePower: 1000.0,
            steeringSensitivity: 1.0,
            centerOfMass: [0, 0, 0]
        };
    }
    VehicleControllerBuilder.prototype.addWheel = function (wheel) {
        if (!this.vehicle.wheels) {
            this.vehicle.wheels = [];
        }
        this.vehicle.wheels.push(wheel);
        return this;
    };
    VehicleControllerBuilder.prototype.setEnginePower = function (enginePower) {
        this.vehicle.enginePower = enginePower;
        return this;
    };
    VehicleControllerBuilder.prototype.setMaxSpeed = function (maxSpeed) {
        this.vehicle.maxSpeed = maxSpeed;
        return this;
    };
    VehicleControllerBuilder.prototype.setBrakePower = function (brakePower) {
        this.vehicle.brakePower = brakePower;
        return this;
    };
    VehicleControllerBuilder.prototype.setSteeringSensitivity = function (steeringSensitivity) {
        this.vehicle.steeringSensitivity = steeringSensitivity;
        return this;
    };
    VehicleControllerBuilder.prototype.setCenterOfMass = function (centerOfMass) {
        this.vehicle.centerOfMass = centerOfMass;
        return this;
    };
    VehicleControllerBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            wheels: this.vehicle.wheels || [],
            enginePower: this.vehicle.enginePower,
            maxSpeed: this.vehicle.maxSpeed,
            brakePower: this.vehicle.brakePower,
            steeringSensitivity: this.vehicle.steeringSensitivity,
            centerOfMass: this.vehicle.centerOfMass
        };
    };
    return VehicleControllerBuilder;
}());
exports.VehicleControllerBuilder = VehicleControllerBuilder;
var WheelBuilder = /** @class */ (function () {
    function WheelBuilder() {
        this.wheel = {
            position: [0, 0, 0],
            radius: 0.5,
            suspensionDistance: 0.5,
            suspensionSpring: 35000,
            suspensionDamper: 4500,
            isSteered: false,
            isDriven: false,
            steeringAngle: 0,
            engineTorque: 0,
            brakeTorque: 0
        };
    }
    WheelBuilder.prototype.setPosition = function (position) {
        this.wheel.position = position;
        return this;
    };
    WheelBuilder.prototype.setRadius = function (radius) {
        this.wheel.radius = radius;
        return this;
    };
    WheelBuilder.prototype.setSuspensionDistance = function (suspensionDistance) {
        this.wheel.suspensionDistance = suspensionDistance;
        return this;
    };
    WheelBuilder.prototype.setSuspensionSpring = function (suspensionSpring) {
        this.wheel.suspensionSpring = suspensionSpring;
        return this;
    };
    WheelBuilder.prototype.setSuspensionDamper = function (suspensionDamper) {
        this.wheel.suspensionDamper = suspensionDamper;
        return this;
    };
    WheelBuilder.prototype.setSteered = function (isSteered) {
        this.wheel.isSteered = isSteered;
        return this;
    };
    WheelBuilder.prototype.setDriven = function (isDriven) {
        this.wheel.isDriven = isDriven;
        return this;
    };
    WheelBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            position: this.wheel.position,
            radius: this.wheel.radius,
            suspensionDistance: this.wheel.suspensionDistance,
            suspensionSpring: this.wheel.suspensionSpring,
            suspensionDamper: this.wheel.suspensionDamper,
            isSteered: this.wheel.isSteered,
            isDriven: this.wheel.isDriven,
            steeringAngle: this.wheel.steeringAngle,
            engineTorque: this.wheel.engineTorque,
            brakeTorque: this.wheel.brakeTorque
        };
    };
    return WheelBuilder;
}());
exports.WheelBuilder = WheelBuilder;
var VehicleControllerUtils = /** @class */ (function () {
    function VehicleControllerUtils() {
    }
    VehicleControllerUtils.setSteering = function (vehicle, steering) {
        for (var _i = 0, _a = vehicle.wheels; _i < _a.length; _i++) {
            var wheel = _a[_i];
            if (wheel.isSteered) {
                wheel.steeringAngle = steering * vehicle.steeringSensitivity;
            }
        }
    };
    VehicleControllerUtils.setEngineTorque = function (vehicle, torque) {
        for (var _i = 0, _a = vehicle.wheels; _i < _a.length; _i++) {
            var wheel = _a[_i];
            if (wheel.isDriven) {
                wheel.engineTorque = torque * vehicle.enginePower;
            }
        }
    };
    VehicleControllerUtils.setBrakeTorque = function (vehicle, brake) {
        for (var _i = 0, _a = vehicle.wheels; _i < _a.length; _i++) {
            var wheel = _a[_i];
            wheel.brakeTorque = brake * vehicle.brakePower;
        }
    };
    VehicleControllerUtils.accelerate = function (vehicle, throttle) {
        this.setEngineTorque(vehicle, throttle);
    };
    VehicleControllerUtils.brake = function (vehicle, brake) {
        this.setBrakeTorque(vehicle, brake);
    };
    VehicleControllerUtils.steer = function (vehicle, steering) {
        this.setSteering(vehicle, steering);
    };
    return VehicleControllerUtils;
}());
exports.VehicleControllerUtils = VehicleControllerUtils;
