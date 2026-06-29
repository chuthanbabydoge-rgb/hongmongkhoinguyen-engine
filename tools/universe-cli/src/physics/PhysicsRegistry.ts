import { PhysicsManager } from "./PhysicsManager.js";
import { PhysicsWorld } from "./PhysicsWorld.js";
import { Rigidbody } from "./Rigidbody.js";
import { Collider } from "./Collider.js";
import { Constraint } from "./Constraint.js";
import { CharacterController } from "./CharacterController.js";
import { VehicleController } from "./VehicleController.js";
import { PhysicsMaterial } from "./PhysicsMaterial.js";

export class PhysicsRegistry {
  private static instance: PhysicsRegistry;
  private managers = new Map<string, PhysicsManager>();
  private worlds = new Map<string, PhysicsWorld>();
  private bodies = new Map<string, Rigidbody>();
  private colliders = new Map<string, Collider>();
  private constraints = new Map<string, Constraint>();
  private characterControllers = new Map<string, CharacterController>();
  private vehicleControllers = new Map<string, VehicleController>();
  private materials = new Map<string, PhysicsMaterial>();

  private constructor() {}

  static getInstance(): PhysicsRegistry {
    if (!PhysicsRegistry.instance) {
      PhysicsRegistry.instance = new PhysicsRegistry();
    }
    return PhysicsRegistry.instance;
  }

  registerManager(id: string, manager: PhysicsManager): void {
    this.managers.set(id, manager);
  }

  unregisterManager(id: string): boolean {
    return this.managers.delete(id);
  }

  getManager(id: string): PhysicsManager | undefined {
    return this.managers.get(id);
  }

  listManagers(): PhysicsManager[] {
    return Array.from(this.managers.values());
  }

  registerWorld(id: string, world: PhysicsWorld): void {
    this.worlds.set(id, world);
  }

  unregisterWorld(id: string): boolean {
    return this.worlds.delete(id);
  }

  getWorld(id: string): PhysicsWorld | undefined {
    return this.worlds.get(id);
  }

  listWorlds(): PhysicsWorld[] {
    return Array.from(this.worlds.values());
  }

  registerBody(id: string, body: Rigidbody): void {
    this.bodies.set(id, body);
  }

  unregisterBody(id: string): boolean {
    return this.bodies.delete(id);
  }

  getBody(id: string): Rigidbody | undefined {
    return this.bodies.get(id);
  }

  listBodies(): Rigidbody[] {
    return Array.from(this.bodies.values());
  }

  registerCollider(id: string, collider: Collider): void {
    this.colliders.set(id, collider);
  }

  unregisterCollider(id: string): boolean {
    return this.colliders.delete(id);
  }

  getCollider(id: string): Collider | undefined {
    return this.colliders.get(id);
  }

  listColliders(): Collider[] {
    return Array.from(this.colliders.values());
  }

  registerConstraint(id: string, constraint: Constraint): void {
    this.constraints.set(id, constraint);
  }

  unregisterConstraint(id: string): boolean {
    return this.constraints.delete(id);
  }

  getConstraint(id: string): Constraint | undefined {
    return this.constraints.get(id);
  }

  listConstraints(): Constraint[] {
    return Array.from(this.constraints.values());
  }

  registerCharacterController(id: string, controller: CharacterController): void {
    this.characterControllers.set(id, controller);
  }

  unregisterCharacterController(id: string): boolean {
    return this.characterControllers.delete(id);
  }

  getCharacterController(id: string): CharacterController | undefined {
    return this.characterControllers.get(id);
  }

  listCharacterControllers(): CharacterController[] {
    return Array.from(this.characterControllers.values());
  }

  registerVehicleController(id: string, controller: VehicleController): void {
    this.vehicleControllers.set(id, controller);
  }

  unregisterVehicleController(id: string): boolean {
    return this.vehicleControllers.delete(id);
  }

  getVehicleController(id: string): VehicleController | undefined {
    return this.vehicleControllers.get(id);
  }

  listVehicleControllers(): VehicleController[] {
    return Array.from(this.vehicleControllers.values());
  }

  registerMaterial(id: string, material: PhysicsMaterial): void {
    this.materials.set(id, material);
  }

  unregisterMaterial(id: string): boolean {
    return this.materials.delete(id);
  }

  getMaterial(id: string): PhysicsMaterial | undefined {
    return this.materials.get(id);
  }

  listMaterials(): PhysicsMaterial[] {
    return Array.from(this.materials.values());
  }

  clear(): void {
    this.managers.clear();
    this.worlds.clear();
    this.bodies.clear();
    this.colliders.clear();
    this.constraints.clear();
    this.characterControllers.clear();
    this.vehicleControllers.clear();
    this.materials.clear();
  }
}
