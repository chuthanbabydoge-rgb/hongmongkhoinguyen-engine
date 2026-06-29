import { PhysicsManager } from "./PhysicsManager.js";
import { PhysicsWorld } from "./PhysicsWorld.js";
import { PhysicsSettings } from "./PhysicsSettings.js";
import { Rigidbody, RigidbodyBuilder } from "./Rigidbody.js";
import { Collider, ColliderBuilder, BoxColliderBuilder, SphereColliderBuilder, CapsuleColliderBuilder } from "./Collider.js";
import { Constraint, ConstraintBuilder, SpringConstraintBuilder, DistanceConstraintBuilder } from "./Constraint.js";
import { CharacterController, CharacterControllerBuilder } from "./CharacterController.js";
import { VehicleController, VehicleControllerBuilder, WheelBuilder, Wheel } from "./VehicleController.js";
import { PhysicsMaterial, PhysicsMaterialBuilder } from "./PhysicsMaterial.js";
import { createPhysicsId } from "./Physics.js";

export class PhysicsFactory {
  static createManager(): PhysicsManager {
    return PhysicsManager.getInstance();
  }

  static createWorld(id?: string, settings?: PhysicsSettings): PhysicsWorld {
    const manager = PhysicsManager.getInstance();
    return manager.createWorld(id);
  }

  static createRigidbody(builder?: RigidbodyBuilder): Rigidbody {
    if (builder) {
      return builder.build();
    }
    return new RigidbodyBuilder().build();
  }

  static createCollider(builder?: ColliderBuilder): Collider {
    if (builder) {
      return builder.build();
    }
    return new ColliderBuilder().build();
  }

  static createBoxCollider(size: [number, number, number]): Collider {
    return new BoxColliderBuilder().setSize(size).build();
  }

  static createSphereCollider(radius: number): Collider {
    return new SphereColliderBuilder().setRadius(radius).build();
  }

  static createCapsuleCollider(radius: number, height: number): Collider {
    return new CapsuleColliderBuilder().setRadius(radius).setHeight(height).build();
  }

  static createConstraint(builder?: ConstraintBuilder): Constraint {
    if (builder) {
      return builder.build();
    }
    return new ConstraintBuilder().build();
  }

  static createSpringConstraint(): Constraint {
    return new SpringConstraintBuilder().build();
  }

  static createDistanceConstraint(): Constraint {
    return new DistanceConstraintBuilder().build();
  }

  static createCharacterController(builder?: CharacterControllerBuilder): CharacterController {
    if (builder) {
      return builder.build();
    }
    return new CharacterControllerBuilder().build();
  }

  static createVehicleController(builder?: VehicleControllerBuilder): VehicleController {
    if (builder) {
      return builder.build();
    }
    return new VehicleControllerBuilder().build();
  }

  static createWheel(builder?: WheelBuilder): Wheel {
    if (builder) {
      return builder.build();
    }
    return new WheelBuilder().build();
  }

  static createPhysicsMaterial(builder?: PhysicsMaterialBuilder): PhysicsMaterial {
    if (builder) {
      return builder.build();
    }
    return new PhysicsMaterialBuilder().build();
  }
}
