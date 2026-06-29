import { System, createSystemId } from "./System.js";

export class QuestSystem implements System {
  id = createSystemId();
  name = "QuestSystem";
  priority = 95;
  enabled = true;

  init(): void {
    console.log("QuestSystem initialized");
  }

  update(deltaTime: number): void {
    // Update quests
  }

  destroy(): void {
    console.log("QuestSystem destroyed");
  }
}
