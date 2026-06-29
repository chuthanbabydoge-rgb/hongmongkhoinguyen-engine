import { BaseModule } from "../BaseModule.js";

export default class PhysicsModule extends BaseModule {
  id = "physics";
  name = "Physics";
  description = "Physics simulation for movement and collisions.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies: string[] = [];
  tags = ["physics", "simulation", "movement"];
  category = "engine";
}
