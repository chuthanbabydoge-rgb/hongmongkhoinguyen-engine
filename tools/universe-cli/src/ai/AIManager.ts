import { AI } from "./AI.js";
import { Agent } from "./Agent.js";
import { AIScheduler } from "./AIScheduler.js";
import { AIRegistry } from "./AIRegistry.js";
import { AIFactory } from "./AIFactory.js";

export class AIManager {
  private static instance: AIManager;
  agents: Agent[];
  scheduler: AIScheduler;
  registry: AIRegistry;
  factory: AIFactory;
  enabled: boolean;

  private constructor() {
    this.agents = [];
    this.scheduler = new AIScheduler();
    this.registry = AIRegistry.getInstance();
    this.factory = AIFactory.getInstance();
    this.enabled = true;
  }

  static getInstance(): AIManager {
    if (!AIManager.instance) {
      AIManager.instance = new AIManager();
    }
    return AIManager.instance;
  }

  addAgent(agent: Agent): void {
    this.agents.push(agent);
    this.scheduler.addAgent(agent);
  }

  removeAgent(agent: Agent): void {
    const index = this.agents.indexOf(agent);
    if (index > -1) {
      this.agents.splice(index, 1);
      this.scheduler.removeAgent(agent);
    }
  }

  getAgents(): Agent[] {
    return [...this.agents];
  }

  getAgent(id: string): Agent | null {
    return this.agents.find(a => a.id === id) || null;
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    this.scheduler.update(deltaTime);
  }

  start(): void {
    this.enabled = true;
    for (const agent of this.agents) {
      agent.start();
    }
  }

  stop(): void {
    this.enabled = false;
    for (const agent of this.agents) {
      agent.stop();
    }
  }

  pause(): void {
    this.scheduler.pause();
  }

  resume(): void {
    this.scheduler.resume();
  }

  getScheduler(): AIScheduler {
    return this.scheduler;
  }

  getRegistry(): AIRegistry {
    return this.registry;
  }

  getFactory(): AIFactory {
    return this.factory;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clear(): void {
    this.agents = [];
    this.scheduler.clear();
  }
}
