import { SceneComponent as ISceneComponent } from "./Scene.js";

export class SceneComponentImpl implements ISceneComponent {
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

export class TransformComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Transform");
  }
}

export class CameraComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Camera");
  }
}

export class LightComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Light");
  }
}

export class MeshRendererComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "MeshRenderer");
  }
}

export class AudioComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Audio");
  }
}

export class ScriptComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Script");
  }
}

export class PhysicsComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Physics");
  }
}

export class ColliderComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Collider");
  }
}

export class AnimatorComponent extends SceneComponentImpl {
  constructor(id: string) {
    super(id, "Animator");
  }
}
