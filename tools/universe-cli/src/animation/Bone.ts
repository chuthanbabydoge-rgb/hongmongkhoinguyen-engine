export class Bone {
  name: string;
  parentName: string;
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
  length: number;

  constructor(name: string, parentName: string = "") {
    this.name = name;
    this.parentName = parentName;
    this.position = { x: 0, y: 0, z: 0 };
    this.rotation = { x: 0, y: 0, z: 0, w: 1 };
    this.scale = { x: 1, y: 1, z: 1 };
    this.length = 1;
  }

  setPosition(x: number, y: number, z: number): void {
    this.position = { x, y, z };
  }

  setRotation(x: number, y: number, z: number, w: number): void {
    this.rotation = { x, y, z, w };
  }

  setScale(x: number, y: number, z: number): void {
    this.scale = { x, y, z };
  }

  setLength(length: number): void {
    this.length = Math.max(0, length);
  }

  getPosition(): Vector3 {
    return { ...this.position };
  }

  getRotation(): Quaternion {
    return { ...this.rotation };
  }

  getScale(): Vector3 {
    return { ...this.scale };
  }

  getLength(): number {
    return this.length;
  }

  clone(): Bone {
    const clone = new Bone(this.name, this.parentName);
    clone.position = { ...this.position };
    clone.rotation = { ...this.rotation };
    clone.scale = { ...this.scale };
    clone.length = this.length;
    return clone;
  }
}

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}
