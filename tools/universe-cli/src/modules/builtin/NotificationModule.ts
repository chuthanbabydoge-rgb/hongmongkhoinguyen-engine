import { BaseModule } from "../BaseModule.js";

export default class NotificationModule extends BaseModule {
  id = "notification";
  name = "Notification";
  description = "Notification routing and event alerts.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["analytics"];
  tags = ["notification", "alert", "events"];
  category = "platform";
}
