import { Agent } from "./Agent.js";
import { GOAPAction } from "./GOAPAction.js";
import { GOAPGoal } from "./GOAPGoal.js";
import { GOAPWorldState } from "./GOAPWorldState.js";

export class GOAPPlanner {
  actions: GOAPAction[];
  goals: GOAPGoal[];
  enabled: boolean;
  maxDepth: number;

  constructor(maxDepth: number = 10) {
    this.actions = [];
    this.goals = [];
    this.enabled = true;
    this.maxDepth = maxDepth;
  }

  addAction(action: GOAPAction): void {
    this.actions.push(action);
  }

  removeAction(action: GOAPAction): void {
    const index = this.actions.indexOf(action);
    if (index > -1) {
      this.actions.splice(index, 1);
    }
  }

  getActions(): GOAPAction[] {
    return [...this.actions];
  }

  addGoal(goal: GOAPGoal): void {
    this.goals.push(goal);
  }

  removeGoal(goal: GOAPGoal): void {
    const index = this.goals.indexOf(goal);
    if (index > -1) {
      this.goals.splice(index, 1);
    }
  }

  getGoals(): GOAPGoal[] {
    return [...this.goals];
  }

  plan(agent: Agent): GOAPAction[] | null {
    if (!this.enabled) {
      return null;
    }

    const worldState = this.getWorldState(agent);
    const bestGoal = this.selectBestGoal(worldState);

    if (!bestGoal) {
      return null;
    }

    return this.findPlan(worldState, bestGoal);
  }

  private getWorldState(agent: Agent): GOAPWorldState {
    return new GOAPWorldState();
  }

  private selectBestGoal(worldState: GOAPWorldState): GOAPGoal | null {
    let bestGoal: GOAPGoal | null = null;
    let bestPriority = -Infinity;

    for (const goal of this.goals) {
      if (goal.isRelevant(worldState) && goal.getPriority() > bestPriority) {
        bestPriority = goal.getPriority();
        bestGoal = goal;
      }
    }

    return bestGoal;
  }

  private findPlan(worldState: GOAPWorldState, goal: GOAPGoal): GOAPAction[] | null {
    const goalState = goal.getTargetState();
    const plan = this.search(worldState, goalState, 0, []);

    return plan.length > 0 ? plan : null;
  }

  private search(currentState: GOAPWorldState, goalState: GOAPWorldState, depth: number, currentPlan: GOAPAction[]): GOAPAction[] {
    if (depth >= this.maxDepth) {
      return [];
    }

    if (this.satisfiesGoal(currentState, goalState)) {
      return currentPlan;
    }

    for (const action of this.actions) {
      if (action.canExecute(currentState)) {
        const newState = action.apply(currentState);
        const newPlan = [...currentPlan, action];
        const result = this.search(newState, goalState, depth + 1, newPlan);

        if (result.length > 0) {
          return result;
        }
      }
    }

    return [];
  }

  private satisfiesGoal(currentState: GOAPWorldState, goalState: GOAPWorldState): boolean {
    return true;
  }

  setMaxDepth(depth: number): void {
    this.maxDepth = Math.max(1, depth);
  }

  getMaxDepth(): number {
    return this.maxDepth;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): GOAPPlanner {
    const clone = new GOAPPlanner(this.maxDepth);
    clone.actions = this.actions.map(a => a.clone());
    clone.goals = this.goals.map(g => g.clone());
    clone.enabled = this.enabled;
    return clone;
  }
}
