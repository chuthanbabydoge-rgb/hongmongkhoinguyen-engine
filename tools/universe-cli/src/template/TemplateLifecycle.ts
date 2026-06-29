export type TemplateState = "created" | "loaded" | "validated" | "installed" | "enabled" | "generating" | "generated" | "disabled" | "disposed";

export class TemplateLifecycleManager {
  private states = new Map<string, TemplateState>();
  private history = new Map<string, TemplateState[]>();

  transition(templateId: string, from: TemplateState, to: TemplateState): boolean {
    const currentState = this.states.get(templateId);
    if (currentState !== from) {
      return false;
    }

    const validTransitions: Record<TemplateState, TemplateState[]> = {
      created: ["loaded"],
      loaded: ["validated"],
      validated: ["installed"],
      installed: ["enabled"],
      enabled: ["generating", "disabled"],
      generating: ["generated"],
      generated: ["enabled"],
      disabled: ["disposed"],
      disposed: []
    };

    if (!validTransitions[from].includes(to)) {
      return false;
    }

    this.states.set(templateId, to);
    const history = this.history.get(templateId) ?? [];
    history.push(to);
    this.history.set(templateId, history);
    return true;
  }

  getState(templateId: string): TemplateState | undefined {
    return this.states.get(templateId);
  }

  setState(templateId: string, state: TemplateState): void {
    this.states.set(templateId, state);
  }

  getHistory(templateId: string): TemplateState[] {
    return this.history.get(templateId) ?? [];
  }

  clear(templateId: string): void {
    this.states.delete(templateId);
    this.history.delete(templateId);
  }

  clearAll(): void {
    this.states.clear();
    this.history.clear();
  }
}
