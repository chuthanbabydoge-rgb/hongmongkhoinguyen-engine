export class PhysicsSettings {
  private gravity: [number, number, number] = [0, -9.81, 0];
  private solverIterations = 8;
  private velocityIterations = 8;
  private substeps = 4;
  private fixedDeltaTime = 0.02;
  private ccd = false;
  private sleeping = true;
  private maxBodies = 10000;
  private maxContacts = 1000;

  setGravity(gravity: [number, number, number]): void {
    this.gravity = gravity;
  }

  getGravity(): [number, number, number] {
    return this.gravity;
  }

  setSolverIterations(iterations: number): void {
    this.solverIterations = iterations;
  }

  getSolverIterations(): number {
    return this.solverIterations;
  }

  setVelocityIterations(iterations: number): void {
    this.velocityIterations = iterations;
  }

  getVelocityIterations(): number {
    return this.velocityIterations;
  }

  setSubsteps(substeps: number): void {
    this.substeps = substeps;
  }

  getSubsteps(): number {
    return this.substeps;
  }

  setFixedDeltaTime(dt: number): void {
    this.fixedDeltaTime = dt;
  }

  getFixedDeltaTime(): number {
    return this.fixedDeltaTime;
  }

  setCCD(enabled: boolean): void {
    this.ccd = enabled;
  }

  getCCD(): boolean {
    return this.ccd;
  }

  setSleeping(enabled: boolean): void {
    this.sleeping = enabled;
  }

  getSleeping(): boolean {
    return this.sleeping;
  }

  setMaxBodies(max: number): void {
    this.maxBodies = max;
  }

  getMaxBodies(): number {
    return this.maxBodies;
  }

  setMaxContacts(max: number): void {
    this.maxContacts = max;
  }

  getMaxContacts(): number {
    return this.maxContacts;
  }

  reset(): void {
    this.gravity = [0, -9.81, 0];
    this.solverIterations = 8;
    this.velocityIterations = 8;
    this.substeps = 4;
    this.fixedDeltaTime = 0.02;
    this.ccd = false;
    this.sleeping = true;
    this.maxBodies = 10000;
    this.maxContacts = 1000;
  }
}
