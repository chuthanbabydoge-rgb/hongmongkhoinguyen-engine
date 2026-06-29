export enum AnimationEventType {
  Footstep = "footstep",
  Attack = "attack",
  Sound = "sound",
  Particle = "particle",
  Script = "script",
  Custom = "custom"
}

export class AnimationEvent {
  time: number;
  type: AnimationEventType;
  functionName: string;
  parameters: unknown[];
  intParameter: number;
  floatParameter: number;
  stringParameter: string;
  objectReference: string;

  constructor(
    time: number,
    type: AnimationEventType,
    functionName: string = "",
    parameters: unknown[] = []
  ) {
    this.time = time;
    this.type = type;
    this.functionName = functionName;
    this.parameters = parameters;
    this.intParameter = 0;
    this.floatParameter = 0;
    this.stringParameter = "";
    this.objectReference = "";
  }

  setIntParameter(value: number): void {
    this.intParameter = value;
  }

  setFloatParameter(value: number): void {
    this.floatParameter = value;
  }

  setStringParameter(value: string): void {
    this.stringParameter = value;
  }

  setObjectReference(value: string): void {
    this.objectReference = value;
  }

  clone(): AnimationEvent {
    const clone = new AnimationEvent(this.time, this.type, this.functionName, [...this.parameters]);
    clone.intParameter = this.intParameter;
    clone.floatParameter = this.floatParameter;
    clone.stringParameter = this.stringParameter;
    clone.objectReference = this.objectReference;
    return clone;
  }
}
