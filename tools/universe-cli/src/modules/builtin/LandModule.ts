import { BaseModule } from "../BaseModule.js";

export default class LandModule extends BaseModule {
  id = "land";
  name = "Land";
  description = "Land ownership and terrain systems.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["world"];
  tags = ["land", "terrain", "property"];
  category = "metaverse";
}
