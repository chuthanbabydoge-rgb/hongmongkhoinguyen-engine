export interface ReplicatedField {
  name: string;
  value: unknown;
  type: FieldType;
}

export enum FieldType {
  Transform = "transform",
  Animation = "animation",
  Physics = "physics",
  Variable = "variable",
  Custom = "custom"
}

export interface ReplicationData {
  entityId: string;
  fields: ReplicatedField[];
  timestamp: number;
}
