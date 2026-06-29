import { Agent } from "./Agent.js";

export class AIScheduler {
  agents: Agent[];
  enabled: boolean;
  timeBudget: number;
  currentTime: number;

  constructor(timeBudget: number = 0.016) {
    this.agents = [];
    this.enabled = true;
    this.timeBudget = timeBudget;
    this.currentTime = 0;
  }

  addAgent(agent: Agent): void {
    if (!this.agents.includes(agent)) {
      this.agents.push(agent);
    }
  }

  removeAgent(agent: Agent): void {
    const index = this.agents.indexOf(agent);
    if (index > -1) {
      this.agents.splice(index, 1);
    }
  }

  getAgents(): Agent[] {
    return [...this.agents];
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    this.currentTime = 0;
    const sortedAgents = this.sortAgentsByPriority();

    for (const agent of sortedAgents) {
      if (this.currentTime >= this.timeBudget) {
        break;
      }

      if (!agent.enabled) {
        continue;
      }

      const startTime = Date.now();
      agent.update(deltaTime);
      const elapsed = (Date.now() - startTime) / 1000;
      this.currentTime += elapsed;
    }
  }

  private sortAgentsByPriority(): Agent[] {
    return [...this.agents].sort((a, b) => {
      return a.priority - b.priority;
    });
  }

  setTimeBudget(budget: number): void {
    this.timeBudget = Math.max(0, budget);
  }

  getTimeBudget(): number {
    return this.timeBudget;
  }

  getCurrentTime(): number {
    return this.currentTime;
  }

  pause(): void {
    this.enabled = false;
  }

  resume(): void {
    this.enabled = true;
  }

  isPaused(): boolean {
    return !this.enabled;
  }

  clear(): void {
    this.agents = [];
    this.currentTime = 0;
  }
}
