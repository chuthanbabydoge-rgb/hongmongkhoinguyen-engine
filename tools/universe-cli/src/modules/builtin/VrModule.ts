import { BaseModule } from "../BaseModule.js";

export default class VrModule extends BaseModule {
  id = "vr";
  name = "VR";
  description = "Virtual reality support module.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["graphics"];
  tags = ["vr", "virtual", "reality"];
  category = "experience";
}
