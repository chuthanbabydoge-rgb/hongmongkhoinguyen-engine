import { BaseModule } from "../BaseModule.js";

export default class AiModule extends BaseModule {
  id = "ai";
  name = "AI";
  description = "Artificial intelligence systems and behaviors.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["npc"];
  tags = ["ai", "behavior", "intelligence"];
  category = "engine";
}
