import { BaseModule } from "../BaseModule.js";

export default class AuthenticationModule extends BaseModule {
  id = "authentication";
  name = "Authentication";
  description = "Provides account authentication and session handling.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["account"];
  tags = ["auth", "security", "login"];
  category = "core";
}
