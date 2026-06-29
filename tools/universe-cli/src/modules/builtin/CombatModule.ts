import { BaseModule } from "../BaseModule.js";

export default class CombatModule extends BaseModule {
  id = "combat";
  name = "Combat";
  description = "Combat systems and battle mechanics.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["inventory"];
  tags = ["combat", "battle", "gameplay"];
  category = "gameplay";
}
