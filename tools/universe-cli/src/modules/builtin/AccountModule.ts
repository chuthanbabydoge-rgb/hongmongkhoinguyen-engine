import { BaseModule } from "../BaseModule.js";

export default class AccountModule extends BaseModule {
  id = "account";
  name = "Account";
  description = "Handles user accounts and profile data.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies: string[] = [];
  tags = ["account", "user", "profile"];
  category = "core";
}
