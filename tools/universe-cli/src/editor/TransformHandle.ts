import { Handle, HandleType } from "./Handle.js";

export enum TransformMode {
  Translate,
  Rotate,
  Scale
}

export enum CoordinateSpace {
  World,
  Local
}

export class TransformHandle extends Handle {
  private transformMode: TransformMode;
  private coordinateSpace: CoordinateSpace;
  private snapEnabled: boolean;
  private snapValue: number;

  constructor(id: string) {
    super(id, HandleType.Transform);
    this.transformMode = TransformMode.Translate;
    this.coordinateSpace = CoordinateSpace.World;
    this.snapEnabled = false;
    this.snapValue = 0.1;
  }

  getTransformMode(): TransformMode {
    return this.transformMode;
  }

  setTransformMode(mode: TransformMode): void {
    this.transformMode = mode;
  }

  getCoordinateSpace(): CoordinateSpace {
    return this.coordinateSpace;
  }

  setCoordinateSpace(space: CoordinateSpace): void {
    this.coordinateSpace = space;
  }

  isSnapEnabled(): boolean {
    return this.snapEnabled;
  }

  setSnapEnabled(enabled: boolean): void {
    this.snapEnabled = enabled;
  }

  toggleSnap(): void {
    this.snapEnabled = !this.snapEnabled;
  }

  getSnapValue(): number {
    return this.snapValue;
  }

  setSnapValue(value: number): void {
    this.snapValue = value;
  }

  render(): void {
  }

  clone(): TransformHandle {
    const cloned = new TransformHandle(this.getId());
    cloned.setPosition(this.getPosition().x, this.getPosition().y, this.getPosition().z);
    cloned.setRotation(this.getRotation().x, this.getRotation().y, this.getRotation().z);
    cloned.setScale(this.getScale().x, this.getScale().y, this.getScale().z);
    cloned.setVisible(this.isVisible());
    cloned.setTransformMode(this.transformMode);
    cloned.setCoordinateSpace(this.coordinateSpace);
    cloned.setSnapEnabled(this.snapEnabled);
    cloned.setSnapValue(this.snapValue);
    return cloned;
  }
}
