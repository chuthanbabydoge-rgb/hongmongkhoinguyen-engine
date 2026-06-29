export enum HandleType {
  Transform,
  Bounds,
  Spline,
  Bezier,
  Path,
  Camera,
  Light,
  Collider
}

export class Handle {
  private id: string;
  private type: HandleType;
  private position: { x: number; y: number; z: number };
  private rotation: { x: number; y: number; z: number };
  private scale: { x: number; y: number; z: number };
  private visible: boolean;

  constructor(id: string, type: HandleType) {
    this.id = id;
    this.type = type;
    this.position = { x: 0, y: 0, z: 0 };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.scale = { x: 1, y: 1, z: 1 };
    this.visible = true;
  }

  getId(): string {
    return this.id;
  }

  getType(): HandleType {
    return this.type;
  }

  setType(type: HandleType): void {
    this.type = type;
  }

  getPosition(): { x: number; y: number; z: number } {
    return this.position;
  }

  setPosition(x: number, y: number, z: number): void {
    this.position = { x, y, z };
  }

  getRotation(): { x: number; y: number; z: number } {
    return this.rotation;
  }

  setRotation(x: number, y: number, z: number): void {
    this.rotation = { x, y, z };
  }

  getScale(): { x: number; y: number; z: number } {
    return this.scale;
  }

  setScale(x: number, y: number, z: number): void {
    this.scale = { x, y, z };
  }

  isVisible(): boolean {
    return this.visible;
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
  }

  render(): void {
  }

  clone(): Handle {
    const cloned = new Handle(this.id, this.type);
    cloned.setPosition(this.position.x, this.position.y, this.position.z);
    cloned.setRotation(this.rotation.x, this.rotation.y, this.rotation.z);
    cloned.setScale(this.scale.x, this.scale.y, this.scale.z);
    cloned.setVisible(this.visible);
    return cloned;
  }
}
