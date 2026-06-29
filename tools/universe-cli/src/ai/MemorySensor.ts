import { Agent } from "./Agent.js";

export class MemoryEntry {
  agent: Agent;
  position: any;
  lastSeenTime: number;
  confidence: number;

  constructor(agent: Agent, position: any, lastSeenTime: number, confidence: number = 1) {
    this.agent = agent;
    this.position = position;
    this.lastSeenTime = lastSeenTime;
    this.confidence = confidence;
  }
}

export class MemorySensor {
  owner: Agent;
  memories: MemoryEntry[];
  memoryDuration: number;
  enabled: boolean;

  constructor(owner: Agent, memoryDuration: number = 30) {
    this.owner = owner;
    this.memories = [];
    this.memoryDuration = memoryDuration;
    this.enabled = true;
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    const currentTime = Date.now() / 1000;
    this.memories = this.memories.filter(memory => {
      const age = currentTime - memory.lastSeenTime;
      return age < this.memoryDuration;
    });

    for (const memory of this.memories) {
      const age = currentTime - memory.lastSeenTime;
      memory.confidence = Math.max(0, 1 - age / this.memoryDuration);
    }
  }

  remember(agent: Agent): void {
    if (!this.enabled) {
      return;
    }

    const existingMemory = this.memories.find(m => m.agent === agent);
    const currentTime = Date.now() / 1000;

    if (existingMemory) {
      existingMemory.position = agent.getPosition();
      existingMemory.lastSeenTime = currentTime;
      existingMemory.confidence = 1;
    } else {
      this.memories.push(new MemoryEntry(agent, agent.getPosition(), currentTime, 1));
    }
  }

  forget(agent: Agent): void {
    const index = this.memories.findIndex(m => m.agent === agent);
    if (index > -1) {
      this.memories.splice(index, 1);
    }
  }

  getRememberedAgents(): Agent[] {
    return this.memories.map(m => m.agent);
  }

  getMemory(agent: Agent): MemoryEntry | null {
    return this.memories.find(m => m.agent === agent) || null;
  }

  setMemoryDuration(duration: number): void {
    this.memoryDuration = Math.max(0, duration);
  }

  getMemoryDuration(): number {
    return this.memoryDuration;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): MemorySensor {
    const clone = new MemorySensor(this.owner, this.memoryDuration);
    clone.memories = this.memories.map(m => new MemoryEntry(m.agent, m.position, m.lastSeenTime, m.confidence));
    clone.enabled = this.enabled;
    return clone;
  }
}
