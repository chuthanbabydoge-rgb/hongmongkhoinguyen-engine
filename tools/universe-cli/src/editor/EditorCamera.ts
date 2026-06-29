export enum CameraMode {
  Orbit,
  Fly,
  Pan
}

export class EditorCamera {
  private id: string;
  private mode: CameraMode;
  private position: { x: number; y: number; z: number };
  private rotation: { x: number; y: number; z: number };
  private fov: number;
  private near: number;
  private far: number;
  private zoom: number;

  constructor(id: string) {
    this.id = id;
    this.mode = CameraMode.Orbit;
    this.position = { x: 0, y: 5, z: -10 };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.fov = 60;
    this.near = 0.1;
    this.far = 1000;
    this.zoom = 1.0;
  }

  getId(): string {
    return this.id;
  }

  getMode(): CameraMode {
    return this.mode;
  }

  setMode(mode: CameraMode): void {
    this.mode = mode;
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

  getFOV(): number {
    return this.fov;
  }

  setFOV(fov: number): void {
    this.fov = fov;
  }

  getNear(): number {
    return this.near;
  }

  setNear(near: number): void {
    this.near = near;
  }

  getFar(): number {
    return this.far;
  }

  setFar(far: number): void {
    this.far = far;
  }

  getZoom(): number {
    return this.zoom;
  }

  setZoom(zoom: number): void {
    this.zoom = zoom;
  }

  orbit(deltaX: number, deltaY: number): void {
    this.rotation.y += deltaX;
    this.rotation.x += deltaY;
  }

  pan(dx: number, dy: number): void {
    this.position.x += dx;
    this.position.y += dy;
  }

  zoomBy(delta: number): void {
    this.zoom += delta;
    this.zoom = Math.max(0.1, this.zoom);
  }

  reset(): void {
    this.position = { x: 0, y: 5, z: -10 };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.zoom = 1.0;
  }

  clone(): EditorCamera {
    const cloned = new EditorCamera(this.id);
    cloned.setMode(this.mode);
    cloned.setPosition(this.position.x, this.position.y, this.position.z);
    cloned.setRotation(this.rotation.x, this.rotation.y, this.rotation.z);
    cloned.setFOV(this.fov);
    cloned.setNear(this.near);
    cloned.setFar(this.far);
    cloned.setZoom(this.zoom);
    return cloned;
  }
}
