export enum PhysicsType {
  Dynamic = "dynamic",
  Static = "static",
  Kinematic = "kinematic"
}

export interface Physics {
  id: string;
  type: PhysicsType;
  enabled: boolean;
}

export function createPhysicsId(): string {
  return `physics_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
