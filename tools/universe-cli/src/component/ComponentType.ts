export type ComponentType =
  | "Transform"
  | "Mesh"
  | "Camera"
  | "Light"
  | "Material"
  | "Animation"
  | "Audio"
  | "Physics"
  | "Collider"
  | "Rigidbody"
  | "Script"
  | "Network"
  | "UI"
  | "Inventory"
  | "Health"
  | "Mana"
  | "Quest"
  | "Skill"
  | "AI"
  | "Custom";

export interface ComponentTypeMetadata {
  type: ComponentType;
  version: string;
  description: string;
  fields: Record<string, { type: string; required: boolean; default?: unknown }>;
}

export const ComponentTypeRegistry: Record<string, ComponentTypeMetadata> = {
  Transform: {
    type: "Transform",
    version: "1.0.0",
    description: "Transform component for position, rotation, scale",
    fields: {
      position: { type: "Vector3", required: true, default: { x: 0, y: 0, z: 0 } },
      rotation: { type: "Quaternion", required: true, default: { x: 0, y: 0, z: 0, w: 1 } },
      scale: { type: "Vector3", required: true, default: { x: 1, y: 1, z: 1 } }
    }
  },
  Mesh: {
    type: "Mesh",
    version: "1.0.0",
    description: "Mesh component for rendering geometry",
    fields: {
      meshId: { type: "string", required: true },
      materialId: { type: "string", required: false }
    }
  },
  Camera: {
    type: "Camera",
    version: "1.0.0",
    description: "Camera component for view projection",
    fields: {
      fov: { type: "number", required: true, default: 60 },
      near: { type: "number", required: true, default: 0.1 },
      far: { type: "number", required: true, default: 1000 }
    }
  },
  Light: {
    type: "Light",
    version: "1.0.0",
    description: "Light component for illumination",
    fields: {
      type: { type: "string", required: true, default: "point" },
      intensity: { type: "number", required: true, default: 1 },
      color: { type: "Color", required: true, default: { r: 1, g: 1, b: 1 } }
    }
  },
  Material: {
    type: "Material",
    version: "1.0.0",
    description: "Material component for surface properties",
    fields: {
      albedo: { type: "Color", required: true, default: { r: 1, g: 1, b: 1 } },
      metallic: { type: "number", required: true, default: 0 },
      roughness: { type: "number", required: true, default: 0.5 }
    }
  },
  Animation: {
    type: "Animation",
    version: "1.0.0",
    description: "Animation component for skeletal animation",
    fields: {
      animationId: { type: "string", required: true },
      speed: { type: "number", required: true, default: 1 },
      loop: { type: "boolean", required: true, default: true }
    }
  },
  Audio: {
    type: "Audio",
    version: "1.0.0",
    description: "Audio component for sound playback",
    fields: {
      audioId: { type: "string", required: true },
      volume: { type: "number", required: true, default: 1 },
      loop: { type: "boolean", required: true, default: false }
    }
  },
  Physics: {
    type: "Physics",
    version: "1.0.0",
    description: "Physics component for physics simulation",
    fields: {
      mass: { type: "number", required: true, default: 1 },
      friction: { type: "number", required: true, default: 0.5 }
    }
  },
  Collider: {
    type: "Collider",
    version: "1.0.0",
    description: "Collider component for collision detection",
    fields: {
      shape: { type: "string", required: true, default: "box" },
      size: { type: "Vector3", required: true, default: { x: 1, y: 1, z: 1 } }
    }
  },
  Rigidbody: {
    type: "Rigidbody",
    version: "1.0.0",
    description: "Rigidbody component for physics body",
    fields: {
      mass: { type: "number", required: true, default: 1 },
      isKinematic: { type: "boolean", required: true, default: false }
    }
  },
  Script: {
    type: "Script",
    version: "1.0.0",
    description: "Script component for custom logic",
    fields: {
      scriptId: { type: "string", required: true },
      enabled: { type: "boolean", required: true, default: true }
    }
  },
  Network: {
    type: "Network",
    version: "1.0.0",
    description: "Network component for multiplayer",
    fields: {
      networkId: { type: "string", required: true },
      isReplicated: { type: "boolean", required: true, default: true }
    }
  },
  UI: {
    type: "UI",
    version: "1.0.0",
    description: "UI component for user interface",
    fields: {
      uiId: { type: "string", required: true },
 anchored: { type: "boolean", required: true, default: false }
    }
  },
  Inventory: {
    type: "Inventory",
    version: "1.0.0",
    description: "Inventory component for item storage",
    fields: {
      capacity: { type: "number", required: true, default: 10 },
      items: { type: "Array", required: true, default: [] }
    }
  },
  Health: {
    type: "Health",
    version: "1.0.0",
    description: "Health component for health system",
    fields: {
      current: { type: "number", required: true, default: 100 },
      max: { type: "number", required: true, default: 100 }
    }
  },
  Mana: {
    type: "Mana",
    version: "1.0.0",
    description: "Mana component for mana system",
    fields: {
      current: { type: "number", required: true, default: 100 },
      max: { type: "number", required: true, default: 100 },
      regenRate: { type: "number", required: true, default: 1 }
    }
  },
  Quest: {
    type: "Quest",
    version: "1.0.0",
    description: "Quest component for quest system",
    fields: {
      questId: { type: "string", required: true },
      state: { type: "string", required: true, default: "inactive" }
    }
  },
  Skill: {
    type: "Skill",
    version: "1.0.0",
    description: "Skill component for skill system",
    fields: {
      skillId: { type: "string", required: true },
      level: { type: "number", required: true, default: 1 },
      cooldown: { type: "number", required: true, default: 0 }
    }
  },
  AI: {
    type: "AI",
    version: "1.0.0",
    description: "AI component for AI behavior",
    fields: {
      behaviorTree: { type: "string", required: true },
      state: { type: "string", required: true, default: "idle" }
    }
  },
  Custom: {
    type: "Custom",
    version: "1.0.0",
    description: "Custom component for custom data",
    fields: {}
  }
};
