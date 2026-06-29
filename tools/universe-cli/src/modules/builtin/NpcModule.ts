import { BaseModule } from "../BaseModule.js";

export default class NpcModule extends BaseModule {
  id = "npc";
  name = "NPC";
  description = "Non-player character behavior and interaction.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["avatar"];
  tags = ["npc", "ai", "interaction"];
  category = "experience";
}
