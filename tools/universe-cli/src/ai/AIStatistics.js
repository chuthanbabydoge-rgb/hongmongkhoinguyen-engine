"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIStatistics = void 0;
var AIStatistics = /** @class */ (function () {
    function AIStatistics() {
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
    AIStatistics.prototype.recordUpdate = function (updateTime) {
        this.totalUpdates++;
        this.averageUpdateTime = (this.averageUpdateTime * (this.totalUpdates - 1) + updateTime) / this.totalUpdates;
        this.maxUpdateTime = Math.max(this.maxUpdateTime, updateTime);
        this.minUpdateTime = Math.min(this.minUpdateTime, updateTime);
    };
    AIStatistics.prototype.recordBehaviorTreeTick = function () {
        this.totalBehaviorTreeTicks++;
    };
    AIStatistics.prototype.recordStateMachineUpdate = function () {
        this.totalStateMachineUpdates++;
    };
    AIStatistics.prototype.recordUtilityAIEvaluation = function () {
        this.totalUtilityAIEvaluations++;
    };
    AIStatistics.prototype.recordGOAPPlan = function () {
        this.totalGOAPPlans++;
    };
    AIStatistics.prototype.recordError = function () {
        this.errors++;
    };
    AIStatistics.prototype.recordWarning = function () {
        this.warnings++;
    };
    AIStatistics.prototype.setTotalAgents = function (count) {
        this.totalAgents = count;
    };
    AIStatistics.prototype.getTotalAgents = function () {
        return this.totalAgents;
    };
    AIStatistics.prototype.setActiveAgents = function (count) {
        this.activeAgents = count;
    };
    AIStatistics.prototype.getActiveAgents = function () {
        return this.activeAgents;
    };
    AIStatistics.prototype.getTotalUpdates = function () {
        return this.totalUpdates;
    };
    AIStatistics.prototype.getAverageUpdateTime = function () {
        return this.averageUpdateTime;
    };
    AIStatistics.prototype.getMaxUpdateTime = function () {
        return this.maxUpdateTime;
    };
    AIStatistics.prototype.getMinUpdateTime = function () {
        return this.minUpdateTime === Infinity ? 0 : this.minUpdateTime;
    };
    AIStatistics.prototype.getTotalBehaviorTreeTicks = function () {
        return this.totalBehaviorTreeTicks;
    };
    AIStatistics.prototype.getTotalStateMachineUpdates = function () {
        return this.totalStateMachineUpdates;
    };
    AIStatistics.prototype.getTotalUtilityAIEvaluations = function () {
        return this.totalUtilityAIEvaluations;
    };
    AIStatistics.prototype.getTotalGOAPPlans = function () {
        return this.totalGOAPPlans;
    };
    AIStatistics.prototype.getErrors = function () {
        return this.errors;
    };
    AIStatistics.prototype.getWarnings = function () {
        return this.warnings;
    };
    AIStatistics.prototype.reset = function () {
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
    };
    AIStatistics.prototype.clone = function () {
        var clone = new AIStatistics();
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
    };
    return AIStatistics;
}());
exports.AIStatistics = AIStatistics;
