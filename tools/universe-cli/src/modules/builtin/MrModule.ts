import { BaseModule } from "../BaseModule.js";

export default class MrModule extends BaseModule {
  id = "mr";
  name = "MR";
  description = "Mixed reality support module.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["vr", "ar"];
  tags = ["mr", "mixed", "reality"];
  category = "experience";
}
