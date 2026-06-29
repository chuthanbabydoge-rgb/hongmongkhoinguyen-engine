import { createPhysicsId } from "./Physics.js";

export interface CharacterController {
  id: string;
  position: [number, number, number];
  velocity: [number, number, number];
  height: number;
  radius: number;
  stepOffset: number;
  slopeLimit: number;
  isGrounded: boolean;
  moveDirection: [number, number, number];
  jumpSpeed: number;
  gravity: number;
}

export class CharacterControllerBuilder {
  private controller: Partial<CharacterController> = {
    position: [0, 0, 0],
    velocity: [0, 0, 0],
    height: 2.0,
    radius: 0.5,
    stepOffset: 0.3,
    slopeLimit: 45,
    isGrounded: false,
    moveDirection: [0, 0, 0],
    jumpSpeed: 8.0,
    gravity: -9.81
  };

  setPosition(position: [number, number, number]): this {
    this.controller.position = position;
    return this;
  }

  setHeight(height: number): this {
    this.controller.height = height;
    return this;
  }

  setRadius(radius: number): this {
    this.controller.radius = radius;
    return this;
  }

  setStepOffset(stepOffset: number): this {
    this.controller.stepOffset = stepOffset;
    return this;
  }

  setSlopeLimit(slopeLimit: number): this {
    this.controller.slopeLimit = slopeLimit;
    return this;
  }

  setJumpSpeed(jumpSpeed: number): this {
    this.controller.jumpSpeed = jumpSpeed;
    return this;
  }

  setGravity(gravity: number): this {
    this.controller.gravity = gravity;
    return this;
  }

  build(): CharacterController {
    return {
      id: createPhysicsId(),
      position: this.controller.position!,
      velocity: this.controller.velocity!,
      height: this.controller.height!,
      radius: this.controller.radius!,
      stepOffset: this.controller.stepOffset!,
      slopeLimit: this.controller.slopeLimit!,
      isGrounded: this.controller.isGrounded!,
      moveDirection: this.controller.moveDirection!,
      jumpSpeed: this.controller.jumpSpeed!,
      gravity: this.controller.gravity!
    };
  }
}

export class CharacterControllerUtils {
  static move(controller: CharacterController, direction: [number, number, number], speed: number, dt: number): void {
    controller.moveDirection = direction;
    controller.velocity[0] = direction[0] * speed;
    controller.velocity[2] = direction[2] * speed;
  }

  static simpleMove(controller: CharacterController, direction: [number, number, number], speed: number): void {
    controller.moveDirection = direction;
    controller.velocity[0] = direction[0] * speed;
    controller.velocity[2] = direction[2] * speed;
  }

  static jump(controller: CharacterController): void {
    if (controller.isGrounded) {
      controller.velocity[1] = controller.jumpSpeed;
      controller.isGrounded = false;
    }
  }

  static checkGround(controller: CharacterController): boolean {
    // Simplified ground check
    return controller.isGrounded;
  }

  static update(controller: CharacterController, dt: number): void {
    // Apply gravity
    if (!controller.isGrounded) {
      controller.velocity[1] += controller.gravity * dt;
    }

    // Update position
    controller.position[0] += controller.velocity[0] * dt;
    controller.position[1] += controller.velocity[1] * dt;
    controller.position[2] += controller.velocity[2] * dt;

    // Ground check
    if (controller.position[1] <= 0) {
      controller.position[1] = 0;
      controller.velocity[1] = 0;
      controller.isGrounded = true;
    }
  }
}
