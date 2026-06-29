import { BaseModule } from "../BaseModule.js";

export default class InventoryModule extends BaseModule {
  id = "inventory";
  name = "Inventory";
  description = "Item inventory management for players.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["wallet"];
  tags = ["inventory", "items", "storage"];
  category = "gameplay";
}
