import { BaseModule } from "../BaseModule.js";

export default class EconomyModule extends BaseModule {
  id = "economy";
  name = "Economy";
  description = "Economy systems for virtual goods and services.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["wallet"];
  tags = ["economy", "market", "finance"];
  category = "platform";
}
