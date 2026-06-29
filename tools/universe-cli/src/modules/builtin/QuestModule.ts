import { BaseModule } from "../BaseModule.js";

export default class QuestModule extends BaseModule {
  id = "quest";
  name = "Quest";
  description = "Quest and mission systems for players.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["npc"];
  tags = ["quest", "mission", "objectives"];
  category = "gameplay";
}
