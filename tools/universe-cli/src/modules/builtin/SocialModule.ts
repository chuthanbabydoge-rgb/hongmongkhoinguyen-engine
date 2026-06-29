import { BaseModule } from "../BaseModule.js";

export default class SocialModule extends BaseModule {
  id = "social";
  name = "Social";
  description = "Social features and community interactions.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["chat"];
  tags = ["social", "community", "sharing"];
  category = "platform";
}
