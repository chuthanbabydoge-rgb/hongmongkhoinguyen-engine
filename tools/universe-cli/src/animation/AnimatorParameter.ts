export enum AnimatorParameterType {
  Bool = "bool",
  Int = "int",
  Float = "float",
  Trigger = "trigger"
}

export class AnimatorParameter {
  name: string;
  type: AnimatorParameterType;
  boolValue: boolean;
  intValue: number;
  floatValue: number;
  triggerValue: boolean;

  constructor(name: string, type: AnimatorParameterType) {
    this.name = name;
    this.type = type;
    this.boolValue = false;
    this.intValue = 0;
    this.floatValue = 0;
    this.triggerValue = false;
  }

  setBool(value: boolean): void {
    if (this.type === AnimatorParameterType.Bool) {
      this.boolValue = value;
    }
  }

  getBool(): boolean {
    return this.boolValue;
  }

  setInt(value: number): void {
    if (this.type === AnimatorParameterType.Int) {
      this.intValue = value;
    }
  }

  getInt(): number {
    return this.intValue;
  }

  setFloat(value: number): void {
    if (this.type === AnimatorParameterType.Float) {
      this.floatValue = value;
    }
  }

  getFloat(): number {
    return this.floatValue;
  }

  setTrigger(): void {
    if (this.type === AnimatorParameterType.Trigger) {
      this.triggerValue = true;
    }
  }

  resetTrigger(): void {
    if (this.type === AnimatorParameterType.Trigger) {
      this.triggerValue = false;
    }
  }

  getTrigger(): boolean {
    return this.triggerValue;
  }

  clone(): AnimatorParameter {
    const clone = new AnimatorParameter(this.name, this.type);
    clone.boolValue = this.boolValue;
    clone.intValue = this.intValue;
    clone.floatValue = this.floatValue;
    clone.triggerValue = this.triggerValue;
    return clone;
  }
}
