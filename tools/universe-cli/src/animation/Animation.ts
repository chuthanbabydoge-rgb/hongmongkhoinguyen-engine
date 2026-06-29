export enum AnimationType {
  Clip = "clip",
  Loop = "loop",
  OneShot = "one_shot",
  Additive = "additive",
  Override = "override",
  BlendSpace = "blend_space",
  Timeline = "timeline",
  Cutscene = "cutscene",
  Procedural = "procedural",
  RuntimeGenerated = "runtime_generated"
}

export enum AnimationState {
  Stopped = "stopped",
  Playing = "playing",
  Paused = "paused",
  Blending = "blending",
  Fading = "fading"
}

export class Animation {
  id: string;
  name: string;
  type: AnimationType;
  duration: number;
  state: AnimationState;
  speed: number;
  weight: number;
  loop: boolean;
  priority: number;

  constructor(id: string, name: string, type: AnimationType, duration: number) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.duration = duration;
    this.state = AnimationState.Stopped;
    this.speed = 1.0;
    this.weight = 1.0;
    this.loop = false;
    this.priority = 0;
  }

  play(): void {
    this.state = AnimationState.Playing;
  }

  pause(): void {
    this.state = AnimationState.Paused;
  }

  resume(): void {
    if (this.state === AnimationState.Paused) {
      this.state = AnimationState.Playing;
    }
  }

  stop(): void {
    this.state = AnimationState.Stopped;
  }

  setSpeed(speed: number): void {
    this.speed = Math.max(0, speed);
  }

  setWeight(weight: number): void {
    this.weight = Math.max(0, Math.min(1, weight));
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  isPlaying(): boolean {
    return this.state === AnimationState.Playing;
  }

  isPaused(): boolean {
    return this.state === AnimationState.Paused;
  }

  isStopped(): boolean {
    return this.state === AnimationState.Stopped;
  }

  clone(): Animation {
    const clone = new Animation(this.id, this.name, this.type, this.duration);
    clone.state = this.state;
    clone.speed = this.speed;
    clone.weight = this.weight;
    clone.loop = this.loop;
    clone.priority = this.priority;
    return clone;
  }
}
