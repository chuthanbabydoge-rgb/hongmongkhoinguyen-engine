export enum CurveType {
  Linear = "linear",
  Constant = "constant",
  Cubic = "cubic",
  Step = "step"
}

export class Keyframe {
  time: number;
  value: number;
  inTangent: number;
  outTangent: number;
  inWeight: number;
  outWeight: number;

  constructor(
    time: number,
    value: number,
    inTangent: number = 0,
    outTangent: number = 0,
    inWeight: number = 0.333,
    outWeight: number = 0.333
  ) {
    this.time = time;
    this.value = value;
    this.inTangent = inTangent;
    this.outTangent = outTangent;
    this.inWeight = inWeight;
    this.outWeight = outWeight;
  }

  clone(): Keyframe {
    return new Keyframe(this.time, this.value, this.inTangent, this.outTangent, this.inWeight, this.outWeight);
  }
}

export class AnimationCurve {
  private keyframes: Keyframe[] = [];
  private type: CurveType;
  private preWrapMode: WrapMode;
  private postWrapMode: WrapMode;

  constructor(type: CurveType = CurveType.Linear) {
    this.type = type;
    this.preWrapMode = WrapMode.ClampForever;
    this.postWrapMode = WrapMode.ClampForever;
  }

  addKeyframe(keyframe: Keyframe): void {
    this.keyframes.push(keyframe);
    this.keyframes.sort((a, b) => a.time - b.time);
  }

  removeKeyframe(index: number): void {
    if (index >= 0 && index < this.keyframes.length) {
      this.keyframes.splice(index, 1);
    }
  }

  getKeyframes(): Keyframe[] {
    return [...this.keyframes];
  }

  getKeyframeCount(): number {
    return this.keyframes.length;
  }

  setType(type: CurveType): void {
    this.type = type;
  }

  getType(): CurveType {
    return this.type;
  }

  setPreWrapMode(mode: WrapMode): void {
    this.preWrapMode = mode;
  }

  setPostWrapMode(mode: WrapMode): void {
    this.postWrapMode = mode;
  }

  evaluate(time: number): number {
    if (this.keyframes.length === 0) {
      return 0;
    }

    if (this.keyframes.length === 1) {
      return this.keyframes[0].value;
    }

    if (time <= this.keyframes[0].time) {
      return this.evaluateWrapMode(time, this.preWrapMode, true);
    }

    if (time >= this.keyframes[this.keyframes.length - 1].time) {
      return this.evaluateWrapMode(time, this.postWrapMode, false);
    }

    return this.evaluateBetweenKeyframes(time);
  }

  private evaluateWrapMode(time: number, mode: WrapMode, isPre: boolean): number {
    const edgeKeyframe = isPre ? this.keyframes[0] : this.keyframes[this.keyframes.length - 1];
    
    switch (mode) {
      case WrapMode.Once:
        return edgeKeyframe.value;
      case WrapMode.Loop:
        const duration = this.keyframes[this.keyframes.length - 1].time - this.keyframes[0].time;
        if (duration === 0) return edgeKeyframe.value;
        const loopedTime = ((time - this.keyframes[0].time) % duration + duration) % duration + this.keyframes[0].time;
        return this.evaluateBetweenKeyframes(loopedTime);
      case WrapMode.PingPong:
        const pingDuration = this.keyframes[this.keyframes.length - 1].time - this.keyframes[0].time;
        if (pingDuration === 0) return edgeKeyframe.value;
        const pingTime = ((time - this.keyframes[0].time) % (pingDuration * 2) + pingDuration * 2) % (pingDuration * 2) + this.keyframes[0].time;
        const effectiveTime = pingTime > pingDuration + this.keyframes[0].time 
          ? pingDuration * 2 - pingTime + this.keyframes[0].time * 2
          : pingTime;
        return this.evaluateBetweenKeyframes(effectiveTime);
      case WrapMode.ClampForever:
      case WrapMode.Default:
      default:
        return edgeKeyframe.value;
    }
  }

  private evaluateBetweenKeyframes(time: number): number {
    for (let i = 0; i < this.keyframes.length - 1; i++) {
      if (time >= this.keyframes[i].time && time <= this.keyframes[i + 1].time) {
        return this.interpolate(this.keyframes[i], this.keyframes[i + 1], time);
      }
    }
    return this.keyframes[this.keyframes.length - 1].value;
  }

  private interpolate(k1: Keyframe, k2: Keyframe, time: number): number {
    const t = (time - k1.time) / (k2.time - k1.time);

    switch (this.type) {
      case CurveType.Linear:
        return this.linearInterpolate(k1, k2, t);
      case CurveType.Constant:
        return k1.value;
      case CurveType.Cubic:
        return this.cubicInterpolate(k1, k2, t);
      case CurveType.Step:
        return t < 0.5 ? k1.value : k2.value;
      default:
        return this.linearInterpolate(k1, k2, t);
    }
  }

  private linearInterpolate(k1: Keyframe, k2: Keyframe, t: number): number {
    return k1.value + (k2.value - k1.value) * t;
  }

  private cubicInterpolate(k1: Keyframe, k2: Keyframe, t: number): number {
    const t2 = t * t;
    const t3 = t2 * t;
    
    const h1 = 2 * t3 - 3 * t2 + 1;
    const h2 = -2 * t3 + 3 * t2;
    const h3 = t3 - 2 * t2 + t;
    const h4 = t3 - t2;

    const m1 = k1.outTangent * (k2.time - k1.time);
    const m2 = k2.inTangent * (k2.time - k1.time);

    return h1 * k1.value + h2 * k2.value + h3 * m1 + h4 * m2;
  }

  clone(): AnimationCurve {
    const clone = new AnimationCurve(this.type);
    clone.preWrapMode = this.preWrapMode;
    clone.postWrapMode = this.postWrapMode;
    for (const keyframe of this.keyframes) {
      clone.addKeyframe(keyframe.clone());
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
