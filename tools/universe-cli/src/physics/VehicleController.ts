import { createPhysicsId } from "./Physics.js";

export interface Wheel {
  id: string;
  position: [number, number, number];
  radius: number;
  suspensionDistance: number;
  suspensionSpring: number;
  suspensionDamper: number;
  isSteered: boolean;
  isDriven: boolean;
  steeringAngle: number;
  engineTorque: number;
  brakeTorque: number;
}

export interface VehicleController {
  id: string;
  wheels: Wheel[];
  enginePower: number;
  maxSpeed: number;
  brakePower: number;
  steeringSensitivity: number;
  centerOfMass: [number, number, number];
}

export class VehicleControllerBuilder {
  private vehicle: Partial<VehicleController> = {
    wheels: [],
    enginePower: 500.0,
    maxSpeed: 50.0,
    brakePower: 1000.0,
    steeringSensitivity: 1.0,
    centerOfMass: [0, 0, 0]
  };

  addWheel(wheel: Wheel): this {
    if (!this.vehicle.wheels) {
      this.vehicle.wheels = [];
    }
    this.vehicle.wheels.push(wheel);
    return this;
  }

  setEnginePower(enginePower: number): this {
    this.vehicle.enginePower = enginePower;
    return this;
  }

  setMaxSpeed(maxSpeed: number): this {
    this.vehicle.maxSpeed = maxSpeed;
    return this;
  }

  setBrakePower(brakePower: number): this {
    this.vehicle.brakePower = brakePower;
    return this;
  }

  setSteeringSensitivity(steeringSensitivity: number): this {
    this.vehicle.steeringSensitivity = steeringSensitivity;
    return this;
  }

  setCenterOfMass(centerOfMass: [number, number, number]): this {
    this.vehicle.centerOfMass = centerOfMass;
    return this;
  }

  build(): VehicleController {
    return {
      id: createPhysicsId(),
      wheels: this.vehicle.wheels || [],
      enginePower: this.vehicle.enginePower!,
      maxSpeed: this.vehicle.maxSpeed!,
      brakePower: this.vehicle.brakePower!,
      steeringSensitivity: this.vehicle.steeringSensitivity!,
      centerOfMass: this.vehicle.centerOfMass!
    };
  }
}

export class WheelBuilder {
  private wheel: Partial<Wheel> = {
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

  setPosition(position: [number, number, number]): this {
    this.wheel.position = position;
    return this;
  }

  setRadius(radius: number): this {
    this.wheel.radius = radius;
    return this;
  }

  setSuspensionDistance(suspensionDistance: number): this {
    this.wheel.suspensionDistance = suspensionDistance;
    return this;
  }

  setSuspensionSpring(suspensionSpring: number): this {
    this.wheel.suspensionSpring = suspensionSpring;
    return this;
  }

  setSuspensionDamper(suspensionDamper: number): this {
    this.wheel.suspensionDamper = suspensionDamper;
    return this;
  }

  setSteered(isSteered: boolean): this {
    this.wheel.isSteered = isSteered;
    return this;
  }

  setDriven(isDriven: boolean): this {
    this.wheel.isDriven = isDriven;
    return this;
  }

  build(): Wheel {
    return {
      id: createPhysicsId(),
      position: this.wheel.position!,
      radius: this.wheel.radius!,
      suspensionDistance: this.wheel.suspensionDistance!,
      suspensionSpring: this.wheel.suspensionSpring!,
      suspensionDamper: this.wheel.suspensionDamper!,
      isSteered: this.wheel.isSteered!,
      isDriven: this.wheel.isDriven!,
      steeringAngle: this.wheel.steeringAngle!,
      engineTorque: this.wheel.engineTorque!,
      brakeTorque: this.wheel.brakeTorque!
    };
  }
}

export class VehicleControllerUtils {
  static setSteering(vehicle: VehicleController, steering: number): void {
    for (const wheel of vehicle.wheels) {
      if (wheel.isSteered) {
        wheel.steeringAngle = steering * vehicle.steeringSensitivity;
      }
    }
  }

  static setEngineTorque(vehicle: VehicleController, torque: number): void {
    for (const wheel of vehicle.wheels) {
      if (wheel.isDriven) {
        wheel.engineTorque = torque * vehicle.enginePower;
      }
    }
  }

  static setBrakeTorque(vehicle: VehicleController, brake: number): void {
    for (const wheel of vehicle.wheels) {
      wheel.brakeTorque = brake * vehicle.brakePower;
    }
  }

  static accelerate(vehicle: VehicleController, throttle: number): void {
    this.setEngineTorque(vehicle, throttle);
  }

  static brake(vehicle: VehicleController, brake: number): void {
    this.setBrakeTorque(vehicle, brake);
  }

  static steer(vehicle: VehicleController, steering: number): void {
    this.setSteering(vehicle, steering);
  }
}
