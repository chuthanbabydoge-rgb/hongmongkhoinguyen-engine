import { BaseModule } from "../BaseModule.js";

export default class VoiceModule extends BaseModule {
  id = "voice";
  name = "Voice";
  description = "Voice chat and voice communication system.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  dependencies = ["chat"];
  tags = ["voice", "audio", "communication"];
  category = "social";
}
