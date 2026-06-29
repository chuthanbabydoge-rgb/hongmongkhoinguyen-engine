import { PhysicsManager } from "./PhysicsManager.js";

export class PhysicsAPI {
  private static instance: PhysicsAPI;
  private manager: PhysicsManager;

  private constructor() {
    this.manager = PhysicsManager.getInstance();
  }

  static getInstance(): PhysicsAPI {
    if (!PhysicsAPI.instance) {
      PhysicsAPI.instance = new PhysicsAPI();
    }
    return PhysicsAPI.instance;
  }

  getManager(): PhysicsManager {
    return this.manager;
  }
}
