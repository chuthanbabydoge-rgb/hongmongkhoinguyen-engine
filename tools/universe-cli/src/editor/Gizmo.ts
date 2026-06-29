export enum GizmoType {
  Move,
  Rotate,
  Scale,
  Rect,
  Universal
}

export class Gizmo {
  private id: string;
  private type: GizmoType;
  private visible: boolean;
  private enabled: boolean;

  constructor(id: string, type: GizmoType) {
    this.id = id;
    this.type = type;
    this.visible = true;
    this.enabled = true;
  }

  getId(): string {
    return this.id;
  }

  getType(): GizmoType {
    return this.type;
  }

  setType(type: GizmoType): void {
    this.type = type;
  }

  isVisible(): boolean {
    return this.visible;
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  render(): void {
  }

  clone(): Gizmo {
    const cloned = new Gizmo(this.id, this.type);
    cloned.setVisible(this.visible);
    cloned.setEnabled(this.enabled);
    return cloned;
  }
}
