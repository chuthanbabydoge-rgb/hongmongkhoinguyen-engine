import { BaseModule } from "../BaseModule.js";

export default class CreatorModule extends BaseModule {
  id = "creator";
  name = "Creator";
  description = "Creator tools for building worlds and experiences.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["avatar"];
  tags = ["creator", "building", "tools"];
  category = "experience";
}
