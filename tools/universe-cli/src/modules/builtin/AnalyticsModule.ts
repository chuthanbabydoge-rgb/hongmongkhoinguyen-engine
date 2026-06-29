import { BaseModule } from "../BaseModule.js";

export default class AnalyticsModule extends BaseModule {
  id = "analytics";
  name = "Analytics";
  description = "Analytics and reporting for the platform.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies: string[] = [];
  tags = ["analytics", "metrics", "reporting"];
  category = "platform";
}
