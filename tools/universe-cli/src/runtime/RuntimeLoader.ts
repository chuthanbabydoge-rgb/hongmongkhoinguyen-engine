import { RuntimeManager } from "./RuntimeManager.js";
import { RuntimeTask } from "./RuntimeTask.js";

export class RuntimeLoader {
  static async load(manager: RuntimeManager): Promise<RuntimeManager> {
    return manager;
  }

  static async registerTask(manager: RuntimeManager, task: RuntimeTask): Promise<void> {
    manager.register(task);
  }
}
