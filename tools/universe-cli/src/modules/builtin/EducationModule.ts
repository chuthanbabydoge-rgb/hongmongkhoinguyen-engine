import { BaseModule } from "../BaseModule.js";

export default class EducationModule extends BaseModule {
  id = "education";
  name = "Education";
  description = "Education and training systems.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["analytics"];
  tags = ["education", "learning", "training"];
  category = "platform";
}
