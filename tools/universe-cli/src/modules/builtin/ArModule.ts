import { BaseModule } from "../BaseModule.js";

export default class ArModule extends BaseModule {
  id = "ar";
  name = "AR";
  description = "Augmented reality support module.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["graphics"];
  tags = ["ar", "augmented", "reality"];
  category = "experience";
}
