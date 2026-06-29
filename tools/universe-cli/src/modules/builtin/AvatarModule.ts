import { BaseModule } from "../BaseModule.js";

export default class AvatarModule extends BaseModule {
  id = "avatar";
  name = "Avatar";
  description = "Manages avatar creation and customization.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["account"];
  tags = ["avatar", "character", "customization"];
  category = "experience";
}
