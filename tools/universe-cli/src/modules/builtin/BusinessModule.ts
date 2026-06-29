import { BaseModule } from "../BaseModule.js";

export default class BusinessModule extends BaseModule {
  id = "business";
  name = "Business";
  description = "Business and commerce workflow modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["wallet"];
  tags = ["business", "commerce", "workflow"];
  category = "platform";
}
