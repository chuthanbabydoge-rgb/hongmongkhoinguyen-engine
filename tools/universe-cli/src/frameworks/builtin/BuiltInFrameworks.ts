import { BaseFramework } from "../BaseFramework.js";

class MmorpgFramework extends BaseFramework {
  id = "mmorpg";
  name = "MMORPG Framework";
  description = "A full MMORPG framework composed of account, wallet, avatar, inventory, combat, quest, npc, chat, voice, analytics, and notification modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["mmorpg", "rpg", "game", "online"];
  dependencies: string[] = [];
  modules = ["account", "wallet", "avatar", "inventory", "combat", "quest", "npc", "chat", "voice", "analytics", "notification", "physics"];
}

class FpsFramework extends BaseFramework {
  id = "fps";
  name = "FPS Framework";
  description = "A first-person shooter framework with account, avatar, combat, physics, and analytics modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["fps", "shooter", "action"];
  dependencies: string[] = [];
  modules = ["account", "avatar", "combat", "physics", "analytics"];
}

class SandboxFramework extends BaseFramework {
  id = "sandbox";
  name = "Sandbox Framework";
  description = "A sandbox framework for open-world creation with inventory, physics, chat, and social modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["sandbox", "creative", "open-world"];
  dependencies: string[] = [];
  modules = ["account", "avatar", "inventory", "physics", "chat", "social", "analytics"];
}

class SurvivalFramework extends BaseFramework {
  id = "survival";
  name = "Survival Framework";
  description = "A survival framework with inventory, combat, quest, npc, and analytics modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["survival", "survive", "adventure"];
  dependencies: string[] = [];
  modules = ["account", "inventory", "combat", "quest", "npc", "analytics"];
}

class EducationFramework extends BaseFramework {
  id = "education";
  name = "Education Framework";
  description = "An education framework with account, avatar, chat, analytics, and notification modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["education", "learning", "training"];
  dependencies: string[] = [];
  modules = ["account", "avatar", "chat", "analytics", "notification"];
}

class BusinessFramework extends BaseFramework {
  id = "business";
  name = "Business Framework";
  description = "A business framework with account, wallet, analytics, notification, and social modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["business", "enterprise", "commerce"];
  dependencies: string[] = [];
  modules = ["account", "wallet", "analytics", "notification", "social"];
}

class CreatorFramework extends BaseFramework {
  id = "creator";
  name = "Creator Framework";
  description = "A creator framework for content creation with avatar, social, chat, and analytics modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["creator", "content", "social"];
  dependencies: string[] = [];
  modules = ["account", "avatar", "social", "chat", "analytics"];
}

class SocialFramework extends BaseFramework {
  id = "social";
  name = "Social Framework";
  description = "A social framework focused on chat, voice, social, analytics, and notification modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["social", "community"];
  dependencies: string[] = [];
  modules = ["account", "social", "chat", "voice", "analytics", "notification"];
}

class MetaverseFramework extends BaseFramework {
  id = "metaverse";
  name = "Metaverse Framework";
  description = "A metaverse framework with avatar, physics, social, chat, voice, analytics, and xr modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["metaverse", "virtual", "xr"];
  dependencies: string[] = [];
  modules = ["account", "avatar", "physics", "social", "chat", "voice", "analytics", "xr"];
}

class DigitalUniverseFramework extends BaseFramework {
  id = "digital-universe";
  name = "Digital Universe Framework";
  description = "A digital universe framework with account, world, avatar, social, analytics, and xr modules.";
  version = "1.0.0";
  author = "HongMongKhoiNguyen";
  category = "framework";
  tags = ["digital-universe", "universe", "virtual"];
  dependencies: string[] = [];
  modules = ["account", "avatar", "social", "analytics", "world", "xr"];
}

export const BuiltInFrameworks = [
  new MmorpgFramework(),
  new FpsFramework(),
  new SandboxFramework(),
  new SurvivalFramework(),
  new EducationFramework(),
  new BusinessFramework(),
  new CreatorFramework(),
  new SocialFramework(),
  new MetaverseFramework(),
  new DigitalUniverseFramework()
];
