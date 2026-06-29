import { Module } from "../Module.js";
import { AuthenticationModule } from "./index.js";
import { AccountModule } from "./index.js";
import { WalletModule } from "./index.js";
import { AvatarModule } from "./index.js";
import { InventoryModule } from "./index.js";
import { ChatModule } from "./index.js";
import { VoiceModule } from "./index.js";
import { CombatModule } from "./index.js";
import { PhysicsModule } from "./index.js";
import { NpcModule } from "./index.js";
import { QuestModule } from "./index.js";
import { AiModule } from "./index.js";
import { BusinessModule } from "./index.js";
import { EducationModule } from "./index.js";
import { CreatorModule } from "./index.js";
import { SocialModule } from "./index.js";
import { EconomyModule } from "./index.js";
import { AnalyticsModule } from "./index.js";
import { NotificationModule } from "./index.js";
import { LandModule } from "./index.js";
import { VrModule } from "./index.js";
import { ArModule } from "./index.js";
import { MrModule } from "./index.js";
import { XrModule } from "./index.js";

export const BuiltInModules: Module[] = [
  new AuthenticationModule(),
  new AccountModule(),
  new WalletModule(),
  new AvatarModule(),
  new InventoryModule(),
  new ChatModule(),
  new VoiceModule(),
  new CombatModule(),
  new PhysicsModule(),
  new NpcModule(),
  new QuestModule(),
  new AiModule(),
  new BusinessModule(),
  new EducationModule(),
  new CreatorModule(),
  new SocialModule(),
  new EconomyModule(),
  new AnalyticsModule(),
  new NotificationModule(),
  new LandModule(),
  new VrModule(),
  new ArModule(),
  new MrModule(),
  new XrModule()
];
