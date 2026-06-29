import { Vector3 } from "./AudioSource.js";

export enum ListenerType {
  Main = "main",
  Additional = "additional",
  VR = "vr",
  XR = "xr"
}

export class AudioListener {
  id: string;
  type: ListenerType;
  position: Vector3;
  forward: Vector3;
  up: Vector3;
  velocity: Vector3;
  enabled: boolean;
  priority: number;

  constructor(id: string, type: ListenerType = ListenerType.Main) {
    this.id = id;
    this.type = type;
    this.position = { x: 0, y: 0, z: 0 };
    this.forward = { x: 0, y: 0, z: -1 };
    this.up = { x: 0, y: 1, z: 0 };
    this.velocity = { x: 0, y: 0, z: 0 };
    this.enabled = true;
    this.priority = 0;
  }

  setPosition(x: number, y: number, z: number): void {
    this.position = { x, y, z };
  }

  getPosition(): Vector3 {
    return { ...this.position };
  }

  setOrientation(forward: Vector3, up: Vector3): void {
    this.forward = { ...forward };
    this.up = { ...up };
  }

  getForward(): Vector3 {
    return { ...this.forward };
  }

  getUp(): Vector3 {
    return { ...this.up };
  }

  setVelocity(x: number, y: number, z: number): void {
    this.velocity = { x, y, z };
  }

  getVelocity(): Vector3 {
    return { ...this.velocity };
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  getPriority(): number {
    return this.priority;
  }

  clone(): AudioListener {
    const clone = new AudioListener(this.id, this.type);
    clone.position = { ...this.position };
    clone.forward = { ...this.forward };
    clone.up = { ...this.up };
    clone.velocity = { ...this.velocity };
    clone.enabled = this.enabled;
    clone.priority = this.priority;
    return clone;
  }
}
