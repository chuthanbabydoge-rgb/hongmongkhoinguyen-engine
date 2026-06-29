export class AIStatistics {
  totalAgents: number;
  activeAgents: number;
  totalUpdates: number;
  averageUpdateTime: number;
  maxUpdateTime: number;
  minUpdateTime: number;
  totalBehaviorTreeTicks: number;
  totalStateMachineUpdates: number;
  totalUtilityAIEvaluations: number;
  totalGOAPPlans: number;
  errors: number;
  warnings: number;

  constructor() {
    this.totalAgents = 0;
    this.activeAgents = 0;
    this.totalUpdates = 0;
    this.averageUpdateTime = 0;
    this.maxUpdateTime = 0;
    this.minUpdateTime = Infinity;
    this.totalBehaviorTreeTicks = 0;
    this.totalStateMachineUpdates = 0;
    this.totalUtilityAIEvaluations = 0;
    this.totalGOAPPlans = 0;
    this.errors = 0;
    this.warnings = 0;
  }

  recordUpdate(updateTime: number): void {
    this.totalUpdates++;
    this.averageUpdateTime = (this.averageUpdateTime * (this.totalUpdates - 1) + updateTime) / this.totalUpdates;
    this.maxUpdateTime = Math.max(this.maxUpdateTime, updateTime);
    this.minUpdateTime = Math.min(this.minUpdateTime, updateTime);
  }

  recordBehaviorTreeTick(): void {
    this.totalBehaviorTreeTicks++;
  }

  recordStateMachineUpdate(): void {
    this.totalStateMachineUpdates++;
  }

  recordUtilityAIEvaluation(): void {
    this.totalUtilityAIEvaluations++;
  }

  recordGOAPPlan(): void {
    this.totalGOAPPlans++;
  }

  recordError(): void {
    this.errors++;
  }

  recordWarning(): void {
    this.warnings++;
  }

  setTotalAgents(count: number): void {
    this.totalAgents = count;
  }

  getTotalAgents(): number {
    return this.totalAgents;
  }

  setActiveAgents(count: number): void {
    this.activeAgents = count;
  }

  getActiveAgents(): number {
    return this.activeAgents;
  }

  getTotalUpdates(): number {
    return this.totalUpdates;
  }

  getAverageUpdateTime(): number {
    return this.averageUpdateTime;
  }

  getMaxUpdateTime(): number {
    return this.maxUpdateTime;
  }

  getMinUpdateTime(): number {
    return this.minUpdateTime === Infinity ? 0 : this.minUpdateTime;
  }

  getTotalBehaviorTreeTicks(): number {
    return this.totalBehaviorTreeTicks;
  }

  getTotalStateMachineUpdates(): number {
    return this.totalStateMachineUpdates;
  }

  getTotalUtilityAIEvaluations(): number {
    return this.totalUtilityAIEvaluations;
  }

  getTotalGOAPPlans(): number {
    return this.totalGOAPPlans;
  }

  getErrors(): number {
    return this.errors;
  }

  getWarnings(): number {
    return this.warnings;
  }

  reset(): void {
    this.totalAgents = 0;
    this.activeAgents = 0;
    this.totalUpdates = 0;
    this.averageUpdateTime = 0;
    this.maxUpdateTime = 0;
    this.minUpdateTime = Infinity;
    this.totalBehaviorTreeTicks = 0;
    this.totalStateMachineUpdates = 0;
    this.totalUtilityAIEvaluations = 0;
    this.totalGOAPPlans = 0;
    this.errors = 0;
    this.warnings = 0;
  }

  clone(): AIStatistics {
    const clone = new AIStatistics();
    clone.totalAgents = this.totalAgents;
    clone.activeAgents = this.activeAgents;
    clone.totalUpdates = this.totalUpdates;
    clone.averageUpdateTime = this.averageUpdateTime;
    clone.maxUpdateTime = this.maxUpdateTime;
    clone.minUpdateTime = this.minUpdateTime;
    clone.totalBehaviorTreeTicks = this.totalBehaviorTreeTicks;
    clone.totalStateMachineUpdates = this.totalStateMachineUpdates;
    clone.totalUtilityAIEvaluations = this.totalUtilityAIEvaluations;
    clone.totalGOAPPlans = this.totalGOAPPlans;
    clone.errors = this.errors;
    clone.warnings = this.warnings;
    return clone;
  }
}
