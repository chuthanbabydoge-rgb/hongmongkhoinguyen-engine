import { BaseModule } from "../BaseModule.js";

export default class WalletModule extends BaseModule {
  id = "wallet";
  name = "Wallet";
  description = "Provides wallet and payment functionality.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["account"];
  tags = ["wallet", "payments", "economy"];
  category = "finance";
}
