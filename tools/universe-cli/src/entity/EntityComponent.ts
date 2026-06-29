import { EntityComponent as IEntityComponent } from "./Entity.js";

export class EntityComponentImpl implements IEntityComponent {
  id: string;
  type: string;
  enabled = true;
  data: Record<string, unknown> = {};

  constructor(id: string, type: string) {
    this.id = id;
    this.type = type;
  }

  init(): void {
    // Override in subclasses
  }

  update(deltaTime: number): void {
    // Override in subclasses
  }

  destroy(): void {
    // Override in subclasses
  }
}

export class TransformComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Transform");
  }
}

export class MeshComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Mesh");
  }
}

export class RendererComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Renderer");
  }
}

export class CameraComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Camera");
  }
}

export class LightComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Light");
  }
}

export class AudioComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Audio");
  }
}

export class AnimationComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Animation");
  }
}

export class PhysicsComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Physics");
  }
}

export class ColliderComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Collider");
  }
}

export class RigidbodyComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Rigidbody");
  }
}

export class AIComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "AI");
  }
}

export class NavigationComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Navigation");
  }
}

export class ScriptComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Script");
  }
}

export class NetworkComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "Network");
  }
}

export class UIComponent extends EntityComponentImpl {
  constructor(id: string) {
    super(id, "UI");
  }
}
