export enum ReplicationFrequency {
  Always = "always",
  OnChange = "on_change",
  Periodic = "periodic",
  Never = "never"
}

export class ReplicationRule {
  id: string;
  componentType: string;
  frequency: ReplicationFrequency;
  interval: number;
  condition: ((data: unknown) => boolean) | null;

  constructor(id: string, componentType: string, frequency: ReplicationFrequency = ReplicationFrequency.Always) {
    this.id = id;
    this.componentType = componentType;
    this.frequency = frequency;
    this.interval = 100;
    this.condition = null;
  }

  setInterval(interval: number): void {
    this.interval = interval;
  }

  getInterval(): number {
    return this.interval;
  }

  setCondition(condition: (data: unknown) => boolean): void {
    this.condition = condition;
  }

  shouldReplicate(data: unknown): boolean {
    if (this.frequency === ReplicationFrequency.Never) {
      return false;
    }
    if (this.frequency === ReplicationFrequency.Always) {
      return true;
    }
    if (this.condition) {
      return this.condition(data);
    }
    return true;
  }

  clone(): ReplicationRule {
    const rule = new ReplicationRule(this.id, this.componentType, this.frequency);
    rule.interval = this.interval;
    rule.condition = this.condition;
    return rule;
  }
}
