import { Animation, AnimationType } from "./Animation.js";
import { AnimationCurve } from "./AnimationCurve.js";
import { AnimationEvent } from "./AnimationEvent.js";

export class AnimationClip extends Animation {
  private curves: Map<string, AnimationCurve> = new Map();
  private events: AnimationEvent[] = [];
  private frameRate: number;
  private wrapMode: WrapMode;
  private rootMotion: boolean;
  private avatarMask: string | null = null;

  constructor(
    id: string,
    name: string,
    duration: number,
    frameRate: number = 30,
    wrapMode: WrapMode = WrapMode.Loop
  ) {
    super(id, name, AnimationType.Clip, duration);
    this.frameRate = frameRate;
    this.wrapMode = wrapMode;
    this.rootMotion = false;
  }

  addCurve(property: string, curve: AnimationCurve): void {
    this.curves.set(property, curve);
  }

  getCurve(property: string): AnimationCurve | undefined {
    return this.curves.get(property);
  }

  getCurves(): Map<string, AnimationCurve> {
    return new Map(this.curves);
  }

  removeCurve(property: string): void {
    this.curves.delete(property);
  }

  addEvent(event: AnimationEvent): void {
    this.events.push(event);
  }

  getEvents(): AnimationEvent[] {
    return [...this.events];
  }

  removeEvent(event: AnimationEvent): void {
    const index = this.events.indexOf(event);
    if (index !== -1) {
      this.events.splice(index, 1);
    }
  }

  getEventsAtTime(time: number): AnimationEvent[] {
    return this.events.filter(e => Math.abs(e.time - time) < 0.016);
  }

  setFrameRate(frameRate: number): void {
    this.frameRate = Math.max(1, frameRate);
  }

  getFrameRate(): number {
    return this.frameRate;
  }

  setWrapMode(wrapMode: WrapMode): void {
    this.wrapMode = wrapMode;
  }

  getWrapMode(): WrapMode {
    return this.wrapMode;
  }

  setRootMotion(enabled: boolean): void {
    this.rootMotion = enabled;
  }

  hasRootMotion(): boolean {
    return this.rootMotion;
  }

  setAvatarMask(mask: string | null): void {
    this.avatarMask = mask;
  }

  getAvatarMask(): string | null {
    return this.avatarMask;
  }

  sample(time: number): Map<string, number> {
    const result = new Map<string, number>();
    for (const [property, curve] of this.curves) {
      const value = curve.evaluate(time);
      if (typeof value === "number") {
        result.set(property, value);
      }
    }
    return result;
  }

  clone(): AnimationClip {
    const clone = new AnimationClip(this.id, this.name, this.duration, this.frameRate, this.wrapMode);
    clone.state = this.state;
    clone.speed = this.speed;
    clone.weight = this.weight;
    clone.loop = this.loop;
    clone.priority = this.priority;
    clone.rootMotion = this.rootMotion;
    clone.avatarMask = this.avatarMask;
    clone.events = this.events.map(e => e.clone());
    for (const [property, curve] of this.curves) {
      clone.addCurve(property, curve.clone());
    }
    return clone;
  }
}

export enum WrapMode {
  Once = "once",
  Loop = "loop",
  PingPong = "ping_pong",
  ClampForever = "clamp_forever",
  Default = "default"
}
