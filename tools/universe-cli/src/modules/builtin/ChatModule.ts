import { BaseModule } from "../BaseModule.js";

export default class ChatModule extends BaseModule {
  id = "chat";
  name = "Chat";
  description = "Enables real-time chat and messaging.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["account"];
  tags = ["chat", "communication", "social"];
  category = "social";
}
