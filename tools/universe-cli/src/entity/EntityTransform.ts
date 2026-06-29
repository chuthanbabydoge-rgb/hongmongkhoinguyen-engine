import { Transform } from "./Entity.js";

export class EntityTransform {
  private transform: Transform;

  constructor() {
    this.transform = {
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0, w: 1 },
      scale: { x: 1, y: 1, z: 1 }
    };
  }

  setPosition(x: number, y: number, z: number): void {
    this.transform.position = { x, y, z };
  }

  getPosition(): { x: number; y: number; z: number } {
    return { ...this.transform.position };
  }

  setRotation(x: number, y: number, z: number, w: number): void {
    this.transform.rotation = { x, y, z, w };
  }

  getRotation(): { x: number; y: number; z: number; w: number } {
    return { ...this.transform.rotation };
  }

  setScale(x: number, y: number, z: number): void {
    this.transform.scale = { x, y, z };
  }

  getScale(): { x: number; y: number; z: number } {
    return { ...this.transform.scale };
  }

  getTransform(): Transform {
    return { ...this.transform };
  }

  setTransform(transform: Transform): void {
    this.transform = { ...transform };
  }

  translate(x: number, y: number, z: number): void {
    this.transform.position.x += x;
    this.transform.position.y += y;
    this.transform.position.z += z;
  }

  rotate(x: number, y: number, z: number, w: number): void {
    this.transform.rotation.x += x;
    this.transform.rotation.y += y;
    this.transform.rotation.z += z;
    this.transform.rotation.w += w;
  }

  scale(x: number, y: number, z: number): void {
    this.transform.scale.x *= x;
    this.transform.scale.y *= y;
    this.transform.scale.z *= z;
  }

  reset(): void {
    this.transform = {
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0, w: 1 },
      scale: { x: 1, y: 1, z: 1 }
    };
  }
}
