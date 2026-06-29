import { BaseModule } from "../BaseModule.js";

export default class XrModule extends BaseModule {
  id = "xr";
  name = "XR";
  description = "Extended reality support module.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["mr"];
  tags = ["xr", "extended", "reality"];
  category = "experience";
}
