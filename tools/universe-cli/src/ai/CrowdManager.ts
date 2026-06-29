import { Agent } from "./Agent.js";
import { CrowdAgent } from "./CrowdAgent.js";

export class CrowdManager {
  id: string;
  name: string;
  agents: CrowdAgent[];
  enabled: boolean;
  maxAgents: number;
  separationRadius: number;
  separationWeight: number;
  cohesionRadius: number;
  cohesionWeight: number;
  alignmentRadius: number;
  alignmentWeight: number;

  constructor(id: string, name: string, maxAgents: number = 100) {
    this.id = id;
    this.name = name;
    this.agents = [];
    this.enabled = true;
    this.maxAgents = maxAgents;
    this.separationRadius = 2;
    this.separationWeight = 1.5;
    this.cohesionRadius = 5;
    this.cohesionWeight = 1;
    this.alignmentRadius = 5;
    this.alignmentWeight = 1;
  }

  addAgent(agent: CrowdAgent): void {
    if (this.agents.length < this.maxAgents) {
      this.agents.push(agent);
    }
  }

  removeAgent(agent: CrowdAgent): void {
    const index = this.agents.indexOf(agent);
    if (index > -1) {
      this.agents.splice(index, 1);
    }
  }

  getAgents(): CrowdAgent[] {
    return [...this.agents];
  }

  getAgent(id: string): CrowdAgent | null {
    return this.agents.find(a => a.id === id) || null;
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    for (const agent of this.agents) {
      agent.update(deltaTime);
    }

    this.applyCrowdBehaviors(deltaTime);
  }

  private applyCrowdBehaviors(deltaTime: number): void {
    for (const agent of this.agents) {
      const separation = this.calculateSeparation(agent);
      const cohesion = this.calculateCohesion(agent);
      const alignment = this.calculateAlignment(agent);

      agent.applyCrowdForce(separation, cohesion, alignment);
    }
  }

  private calculateSeparation(agent: CrowdAgent): any {
    let force = { x: 0, y: 0, z: 0 };
    const position = agent.getPosition();

    for (const other of this.agents) {
      if (other === agent) {
        continue;
      }

      const otherPosition = other.getPosition();
      const distance =this.calculateDistance(position, otherPosition);

      if (distance < this.separationRadius && distance > 0) {
        const direction = {
          x: position.x - otherPosition.x,
          y: position.y - otherPosition.y,
          z: position.z - otherPosition.z
        };

        const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
        const normalized = {
          x: direction.x / length,
          y: direction.y / length,
          z: direction.z / length
        };

        force.x += normalized.x / distance;
        force.y += normalized.y / distance;
        force.z += normalized.z / distance;
      }
    }

    return {
      x: force.x * this.separationWeight,
      y: force.y * this.separationWeight,
      z: force.z * this.separationWeight
    };
  }

  private calculateCohesion(agent: CrowdAgent): any {
    let center = { x: 0, y: 0, z: 0 };
    let count = 0;
    const position = agent.getPosition();

    for (const other of this.agents) {
      if (other === agent) {
        continue;
      }

      const otherPosition = other.getPosition();
      const distance = this.calculateDistance(position, otherPosition);

      if (distance < this.cohesionRadius) {
        center.x += otherPosition.x;
        center.y += otherPosition.y;
        center.z += otherPosition.z;
        count++;
      }
    }

    if (count === 0) {
      return { x: 0, y: 0, z: 0 };
    }

    center.x /= count;
    center.y /= count;
    center.z /= count;

    const direction = {
      x: center.x - position.x,
      y: center.y - position.y,
      z: center.z - position.z
    };

    const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
    const normalized = {
      x: direction.x / length,
      y: direction.y / length,
      z: direction.z / length
    };

    return {
      x: normalized.x * this.cohesionWeight,
      y: normalized.y * this.cohesionWeight,
      z: normalized.z * this.cohesionWeight
    };
  }

  private calculateAlignment(agent: CrowdAgent): any {
    let averageVelocity = { x: 0, y: 0, z: 0 };
    let count = 0;
    const position = agent.getPosition();

    for (const other of this.agents) {
      if (other === agent) {
        continue;
      }

      const otherPosition = other.getPosition();
      const distance = this.calculateDistance(position, otherPosition);

      if (distance < this.alignmentRadius) {
        const velocity = other.getVelocity();
        averageVelocity.x += velocity.x;
        averageVelocity.y += velocity.y;
        averageVelocity.z += velocity.z;
        count++;
      }
    }

    if (count === 0) {
      return { x: 0, y: 0, z: 0 };
    }

    averageVelocity.x /= count;
    averageVelocity.y /= count;
    averageVelocity.z /= count;

    const length = Math.sqrt(averageVelocity.x * averageVelocity.x + averageVelocity.y * averageVelocity.y + averageVelocity.z * averageVelocity.z);
    const normalized = {
      x: averageVelocity.x / length,
      y: averageVelocity.y / length,
      z: averageVelocity.z / length
    };

    return {
      x: normalized.x * this.alignmentWeight,
      y: normalized.y * this.alignmentWeight,
      z: normalized.z * this.alignmentWeight
    };
  }

  private calculateDistance(a: any, b: any): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  setMaxAgents(max: number): void {
    this.maxAgents = Math.max(1, max);
  }

  getMaxAgents(): number {
    return this.maxAgents;
  }

  setSeparationRadius(radius: number): void {
    this.separationRadius = Math.max(0, radius);
  }

  getSeparationRadius(): number {
    return this.separationRadius;
  }

  setSeparationWeight(weight: number): void {
    this.separationWeight = Math.max(0, weight);
  }

  getSeparationWeight(): number {
    return this.separationWeight;
  }

  setCohesionRadius(radius: number): void {
    this.cohesionRadius = Math.max(0, radius);
  }

  getCohesionRadius(): number {
    return this.cohesionRadius;
  }

  setCohesionWeight(weight: number): void {
    this.cohesionWeight = Math.max(0, weight);
  }

  getCohesionWeight(): number {
    return this.cohesionWeight;
  }

  setAlignmentRadius(radius: number): void {
    this.alignmentRadius = Math.max(0, radius);
  }

  getAlignmentRadius(): number {
    return this.alignmentRadius;
  }

  setAlignmentWeight(weight: number): void {
    this.alignmentWeight = Math.max(0, weight);
  }

  getAlignmentWeight(): number {
    return this.alignmentWeight;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): CrowdManager {
    const clone = new CrowdManager(this.id, this.name, this.maxAgents);
    clone.agents = this.agents.map(a => a.clone());
    clone.enabled = this.enabled;
    clone.separationRadius = this.separationRadius;
    clone.separationWeight = this.separationWeight;
    clone.cohesionRadius = this.cohesionRadius;
    clone.cohesionWeight = this.cohesionWeight;
    clone.alignmentRadius = this.alignmentRadius;
    clone.alignmentWeight = this.alignmentWeight;
    return clone;
  }
}
