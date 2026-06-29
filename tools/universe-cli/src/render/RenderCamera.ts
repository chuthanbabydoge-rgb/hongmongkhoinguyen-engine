export interface RenderCamera {
  id: string;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  fov: number;
  near: number;
  far: number;
  aspect: number;
  projection: "Perspective" | "Orthographic";
}

export class RenderCameraManager {
  private cameras = new Map<string, RenderCamera>();

  createCamera(id: string, fov: number = 60, near: number = 0.1, far: number = 1000): RenderCamera {
    const camera: RenderCamera = {
      id,
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
      fov,
      near,
      far,
      aspect: 16 / 9,
      projection: "Perspective"
    };
    this.cameras.set(id, camera);
    return camera;
  }

  getCamera(id: string): RenderCamera | undefined {
    return this.cameras.get(id);
  }

  removeCamera(id: string): boolean {
    return this.cameras.delete(id);
  }

  listCameras(): RenderCamera[] {
    return Array.from(this.cameras.values());
  }
}
