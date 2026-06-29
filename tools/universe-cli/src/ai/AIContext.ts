import { Agent } from "./Agent.js";
import { Blackboard } from "./Blackboard.js";

export class AIContext {
  agent: Agent;
  blackboard: Blackboard;
  deltaTime: number;
  currentTime: number;
  userData: Map<string, any>;

  constructor(agent: Agent, deltaTime: number = 0) {
    this.agent = agent;
    this.blackboard = agent.blackboard;
    this.deltaTime = deltaTime;
    this.currentTime = Date.now();
    this.userData = new Map();
  }

  setAgent(agent: Agent): void {
    this.agent = agent;
    this.blackboard = agent.blackboard;
  }

  getAgent(): Agent {
    return this.agent;
  }

  setDeltaTime(deltaTime: number): void {
    this.deltaTime = deltaTime;
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  setCurrentTime(time: number): void {
    this.currentTime = time;
  }

  getCurrentTime(): number {
    return this.currentTime;
  }

  setUserData(key: string, value: any): void {
    this.userData.set(key, value);
  }

  getUserData(key: string): any {
    return this.userData.get(key);
  }

  hasUserData(key: string): boolean {
    return this.userData.has(key);
  }

  removeUserData(key: string): void {
    this.userData.delete(key);
  }

  clearUserData(): void {
    this.userData.clear();
  }

  clone(): AIContext {
    const clone = new AIContext(this.agent, this.deltaTime);
    clone.currentTime = this.currentTime;
    clone.userData = new Map(this.userData);
    return clone;
  }
}
